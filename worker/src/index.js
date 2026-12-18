// Serviço do botão de WhatsApp do alanlisboa.pro, publicado como Cloudflare Worker.
// Confere a verificação do Turnstile e só então devolve o link do WhatsApp.
// O número fica guardado na Cloudflare (segredo WHATSAPP_NUMBER), nunca no site.

const lista = (valor) => (valor || "").split(",").map((s) => s.trim()).filter(Boolean);

const resposta = (dados, status, cabecalhos) =>
  new Response(JSON.stringify(dados), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...cabecalhos },
  });

export default {
  async fetch(pedido, env) {
    const origem = pedido.headers.get("Origin") || "";
    if (!lista(env.ALLOWED_ORIGINS).includes(origem)) return new Response("Origem não permitida", { status: 403 });

    const cors = {
      "Access-Control-Allow-Origin": origem,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    };
    if (pedido.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (pedido.method !== "POST") return resposta({ erro: "método não permitido" }, 405, cors);
    if (!env.TURNSTILE_SECRET || !/^\d{10,15}$/.test(env.WHATSAPP_NUMBER || "")) {
      return resposta({ erro: "serviço não configurado" }, 500, cors);
    }

    let corpo;
    try {
      corpo = await pedido.json();
    } catch {
      return resposta({ erro: "pedido inválido" }, 400, cors);
    }
    const token = typeof corpo.token === "string" ? corpo.token : "";
    const texto = typeof corpo.texto === "string" ? corpo.texto.slice(0, 500) : "";
    if (!token || token.length > 2048) return resposta({ erro: "verificação ausente" }, 400, cors);

    const formulario = new FormData();
    formulario.append("secret", env.TURNSTILE_SECRET);
    formulario.append("response", token);
    const ip = pedido.headers.get("CF-Connecting-IP");
    if (ip) formulario.append("remoteip", ip);

    let resultado;
    try {
      const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: formulario });
      resultado = await r.json();
    } catch {
      return resposta({ erro: "não foi possível verificar" }, 502, cors);
    }

    const dominios = lista(env.ALLOWED_HOSTNAMES);
    const valido =
      resultado.success === true &&
      resultado.action === "whatsapp" &&
      (dominios.length === 0 || dominios.includes(resultado.hostname));
    if (!valido) return resposta({ erro: "verificação recusada" }, 403, cors);

    const url = `https://wa.me/${env.WHATSAPP_NUMBER}` + (texto ? `?text=${encodeURIComponent(texto)}` : "");
    return resposta({ url }, 200, cors);
  },
};

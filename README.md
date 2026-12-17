# alanlisboa.pro

Site pessoal do Alan Lisboa. React + Vite, publicado pelo GitHub Pages a partir da pasta `docs`.

## Rodar e publicar

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # gera a pasta docs, já com o HTML pronto
```

Depois do build, faça o commit incluindo a pasta `docs`.

## Onde mexer

- `src/textos/pt.ts` e `src/textos/en.ts`: todos os textos, nos dois idiomas
- `src/config.ts`: links, endereços das páginas e situação de cada produto
- `src/estilos.css`: cores dos temas claro e escuro, no topo do arquivo

Em `src/config.ts`, `mostrarLink` controla o botão "Conhecer" de cada produto e `fechado`, o aviso "Ainda não aberto ao público".

## Páginas

| | Português | Inglês |
|---|---|---|
| Início | `/` | `/en/` |
| Perfil | `/perfil/` | `/en/profile/` |

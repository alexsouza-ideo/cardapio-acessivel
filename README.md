# Cardápio acessível

Página de cardápio para uma padaria que não existe, a Padaria Órbita. É um projeto de demonstração: nomes, itens e preços foram inventados.

## O que dá para fazer

Quem visita procura um item pelo nome ou ingrediente (com ou sem acento), escolhe a categoria, marca vegano ou sem lactose e troca entre tema claro e escuro. A lista muda na hora.

## Como abrir

Baixe o repositório e abra o `index.html` no navegador. Não há instalação nem dependências.

## Acessibilidade

- Link para pular direto ao cardápio e foco visível em tudo que se clica.
- Filtros feitos com controles nativos (`fieldset`, rádio e caixa de seleção), que já funcionam no teclado.
- A contagem de resultados é uma região `status`, para o leitor de tela avisar quando a lista muda.
- O tema começa igual ao do sistema.
- Grade que vai de uma coluna no celular a várias no computador.

Ainda não testei com um leitor de tela de verdade, então não afirmo conformidade com a WCAG.

## Código e testes

`filtro.js` guarda as regras, `app.js` cuida da tela e `dados.js` tem os itens. A página insere texto só com `textContent`.

```bash
npm test
```

Os testes usam o executor que já vem no Node (versão 20 ou mais nova).

## Licença

MIT.

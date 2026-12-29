const test = require("node:test");
const assert = require("node:assert/strict");
const { filtrar, textoContagem } = require("../filtro.js");

const itens = [
  { nome: "Café coado", categoria: "Bebidas", descricao: "Xícara", vegano: true, semLactose: true },
  { nome: "Cappuccino", categoria: "Bebidas", descricao: "Com leite", vegano: false, semLactose: false },
  { nome: "Bolo de banana", categoria: "Doces", descricao: "Com canela", vegano: true, semLactose: true }
];
const nomes = (lista) => lista.map((item) => item.nome);

test("sem filtros devolve tudo", () => {
  assert.equal(filtrar(itens).length, 3);
});

test("busca ignora acento e maiúscula", () => {
  assert.deepEqual(nomes(filtrar(itens, { busca: "  CAFE " })), ["Café coado"]);
});

test("busca também olha a descrição", () => {
  assert.deepEqual(nomes(filtrar(itens, { busca: "canela" })), ["Bolo de banana"]);
});

test("categoria e preferência valem juntas", () => {
  assert.deepEqual(nomes(filtrar(itens, { categoria: "Bebidas", vegano: true })), ["Café coado"]);
});

test("contagem no singular, plural e vazio", () => {
  assert.equal(textoContagem(1), "1 item");
  assert.equal(textoContagem(3), "3 itens");
  assert.equal(textoContagem(0), "Nenhum item com esses filtros.");
});

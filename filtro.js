/* Regras de filtro, separadas da tela para poderem ser testadas no Node. */
function semAcento(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function filtrar(itens, { busca = "", categoria = "Todos", vegano = false, semLactose = false } = {}) {
  const termo = semAcento(busca.trim());
  return itens.filter((item) =>
    (categoria === "Todos" || item.categoria === categoria) &&
    (!vegano || item.vegano) &&
    (!semLactose || item.semLactose) &&
    semAcento(`${item.nome} ${item.descricao}`).includes(termo)
  );
}

function textoContagem(total) {
  if (total === 0) return "Nenhum item com esses filtros.";
  return total === 1 ? "1 item" : `${total} itens`;
}

if (typeof module !== "undefined") {
  module.exports = { semAcento, filtrar, textoContagem };
}

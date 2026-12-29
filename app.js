/* Liga o formulário à lista. Todo texto entra com textContent. */
const lista = document.getElementById("itens");
const contagem = document.getElementById("contagem");
const formulario = document.getElementById("filtros");
const botaoTema = document.getElementById("tema");
const preco = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const categorias = ["Todos", ...new Set(ITENS.map((item) => item.categoria))];
for (const [indice, nome] of categorias.entries()) {
  const rotulo = document.createElement("label");
  const opcao = document.createElement("input");
  opcao.type = "radio";
  opcao.name = "categoria";
  opcao.value = nome;
  opcao.checked = indice === 0;
  rotulo.append(opcao, ` ${nome}`);
  document.getElementById("categorias").append(rotulo);
}

function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  elemento.className = classe;
  elemento.textContent = texto;
  return elemento;
}

function desenhar() {
  const visiveis = filtrar(ITENS, {
    busca: formulario.busca.value,
    categoria: formulario.categoria.value,
    vegano: formulario.vegano.checked,
    semLactose: formulario.semLactose.checked
  });

  lista.replaceChildren(...visiveis.map((item) => {
    const cartao = document.createElement("li");
    cartao.append(
      criar("h2", "nome", item.nome),
      criar("p", "descricao", item.descricao),
      criar("p", "preco", preco.format(item.preco))
    );
    const marcas = [item.vegano && "Vegano", item.semLactose && "Sem lactose"].filter(Boolean);
    if (marcas.length) cartao.append(criar("p", "marcas", marcas.join(" · ")));
    return cartao;
  }));

  contagem.textContent = textoContagem(visiveis.length);
}

function aplicarTema(escuro) {
  document.documentElement.dataset.tema = escuro ? "escuro" : "claro";
  botaoTema.setAttribute("aria-pressed", String(escuro));
}

formulario.addEventListener("input", desenhar);
formulario.addEventListener("submit", (evento) => evento.preventDefault());
botaoTema.addEventListener("click", () => aplicarTema(document.documentElement.dataset.tema !== "escuro"));

aplicarTema(window.matchMedia("(prefers-color-scheme: dark)").matches);
desenhar();

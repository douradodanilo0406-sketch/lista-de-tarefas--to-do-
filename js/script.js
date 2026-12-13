// seleção de elementos
const containerLista = document.querySelector("#lista-conteiner");
const formCartaoTarefa = document.querySelector("#cartaoTarefa");
const inputCdtCartaoTarefa = document.querySelector(".inputTarefa");
const formCartaoEditar = document.querySelector("#cartaoEditar");
const inputCdtEditar = document.querySelector(".inputEditar");
const barraDeFerramentas = document.querySelector("#barra-de-ferramentas");
const cartaoPesquisar = document.querySelector("#cartaoPesquisar");
const inputCdtPesquisar = document.querySelector(".inputPesquisar");
const cartaoFiltro = document.querySelector("#cartaoFiltro");
const botoesFiltro = document.querySelector(".cdt-filtro");
const listaDeTarefas = document.querySelector("#lista-de-tarefas");
const cartoesDeTarefas = document.querySelector("#cartoes-de-tarefas");
const cartaoTarefaIndividual = document.querySelector(".tarefas");

// funções
const saveLista = (text) => {
    const tarefa_a_fazer = document.createElement("div");
    tarefa_a_fazer.classList.add("valorInput")

    const tarefa_a_fazerTitulo = document.createElement("h3");
    tarefa_a_fazerTitulo.innerText = text;
    tarefa_a_fazer.appendChild(tarefa_a_fazerTitulo);
    console.log(tarefa_a_fazer)
}
// eventos

formCartaoTarefa.addEventListener("submit", (e) => {
    e.preventDefault();

    const valorInput = inputCdtCartaoTarefa.value

    if(valorInput) {
        saveLista(valorInput)
    }
})
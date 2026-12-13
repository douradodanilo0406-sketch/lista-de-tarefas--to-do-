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
const botoesFiltro = document.querySelector("#cdt-filtro");
const listaDeTarefas = document.querySelector("#lista-de-tarefas");
const cartoesDeTarefas = document.querySelector("#cartoes-de-tarefas");
const btnTarefas = document.querySelector(".tarefas");
const btnCancelar = document.querySelector("#cancel-edit-btn");

// funções
const saveLista = (text) => {
    const tarefa_a_fazer = document.createElement("div");
    tarefa_a_fazer.classList.add(".btnTarefas");

        const tarefa_a_fazerTitulo = document.createElement("h3");
        tarefa_a_fazerTitulo.innerText = text;
        tarefa_a_fazerTitulo.appendChild(tarefa_a_fazer);

        const finalizarBtn = document.createElement("button");
        finalizarBtn.classList.add("finalizar-lista");
        finalizarBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
        finalizarBtn.appendChild(tarefa_a_fazer);

        const editarBtn = document.createElement("button");
        editarBtn.classList.add("editar-lista");
        editarBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';
        editarBtn.appendChild(tarefa_a_fazer);

        const removerBtn = document.createElement("button");
        removerBtn.classList.add("remover-lista");
        removerBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        removerBtn.appendChild(tarefa_a_fazer);

    cartoesDeTarefas.appendChild(tarefa_a_fazer);    
};
// eventos

formCartaoTarefa.addEventListener("submit", (e) => {
    e.preventDefault();

    const valorInput = inputCdtCartaoTarefa.value

    if(valorInput) {
        saveLista(valorInput)
    }
})
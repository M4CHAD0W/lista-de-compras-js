const inputItem = document.getElementById("input-item");
import { criarItemDaLista } from "./scripts/criarItemDalista.js";
import verificarListaVazia from "./scripts/verificarListaVazia.js";
const listaDeCompras = document.getElementById("lista-de-compras");
const botaoAdicionar = document.getElementById("adicionar-item");




botaoAdicionar.addEventListener("click", (evento) => {
    const item = criarItemDaLista(evento);

    if (item) {
        listaDeCompras.appendChild(item);
    }

    verificarListaVazia(listaDeCompras);
});


verificarListaVazia(listaDeCompras);


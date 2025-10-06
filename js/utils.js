//Funções Utilitárias
const obterTotal = (id) => document.getElementById(id);
const formataMoeda = (valor) => valor.toFixed(2).replace('.', ',');

//Funções puras
export const valorNegativo = (valor) => valor < 0;

//Atualizar interface
export const atualizarInterface = (gastosPorCategoria) => {
    const categorias = gastosPorCategoria.categorias;

    categorias.forEach(({nome, valor}) =>{
        const elemento = obterTotal(nome);
        elemento.textContent = `${nome}: R$ ${formataMoeda(valor)}`;
    });

    const elementoTotal = obterTotal("Total");
    elementoTotal.textContent = `Total: R$ ${formataMoeda(gastosPorCategoria.obterTotal())}`;
}
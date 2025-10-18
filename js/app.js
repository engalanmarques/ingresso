// capturar quantidades iniciais
let totalPista = document.getElementById('qtd-pista').textContent;
let totalSuperior = document.getElementById('qtd-superior').textContent;
let totalInferior = document.getElementById('qtd-inferior').textContent;

function comprar(){
    //capturar tipo e quantidade do ingresso escolhido
    let tipo = document.getElementById('tipo-ingresso').value;
    let quantidade = document.getElementById('qtd').value;
    // limpar campo da quantidade
    document.getElementById('qtd').value = '';
    atualizaIngressosDisponiveis(tipo, quantidade);
}
function atualizaIngressosDisponiveis(tipo, quantidade){

}
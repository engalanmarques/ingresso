// capturar quantidades iniciais
let totalPista = parseInt(document.getElementById('qtd-pista').textContent);
let totalSuperior = parseInt(document.getElementById('qtd-superior').textContent);
let totalInferior = parseInt(document.getElementById('qtd-inferior').textContent);

function comprar(){
    //capturar tipo e quantidade do ingresso escolhido
    let tipo = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);
    // limpar campo da quantidade
    document.getElementById('qtd').value = '';
    atualizaIngressosDisponiveis(tipo, quantidade);
}
function atualizaIngressosDisponiveis(tipo, quantidade){
    // atualizar valores e alterar na tela
    if (tipo == 'pista' && totalPista >= quantidade){
        totalPista -= quantidade;
        document.getElementById('qtd-pista').textContent = totalPista;
    } else if (tipo == 'inferior' && totalInferior >= quantidade){
        totalInferior -= quantidade;
        document.getElementById('qtd-inferior').textContent = totalInferior;
    } else if (tipo == 'superior' && totalSuperior >= quantidade){
        totalSuperior -= quantidade;
        document.getElementById('qtd-superior').textContent = totalSuperior;
    } else {
        alert(`Não há ingressos suficiente do tipo ${tipo}`)
    }

}
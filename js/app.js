let totalGeral; 
// Variável global que acumula o valor total do carrinho.

limpar();
// Chama a função limpar() assim que o script é carregado,
// garantindo que o carrinho comece zerado.

function adicionar() {
    // Função executada quando o usuário clicar em "Adicionar"

    let produto = document.getElementById('produto').value;
    // Pega o produto selecionado no <select>

    let quantidade = document.getElementById('quantidade').value;
    // Pega o valor que o usuário digitou no campo de quantidade

    // Verificar se o produto selecionado é válido
    if (!produto || produto.trim() === "") {
        alert("Selecione um produto válido.");
        // Se nenhum produto foi escolhido, mostra alerta
        return; // Interrompe a função
    }

    // Verificar se a quantidade inserida é válida
    if (isNaN(quantidade) || quantidade <= 0) {
        alert("Insira uma quantidade válida.");
        // Impede quantidade inválida
        return;
    }

    let nomeProduto = produto.split('-')[0];
    // Divide o texto do produto no "-" e pega a parte do nome

    let valorUnitario = parseFloat(produto.split('R$')[1]);
    // Divide no "R$" e pega apenas o número do preço

    let preco = quantidade * valorUnitario;
    // Calcula o preço total daquele produto (unitário × quantidade)

    let carrinho = document.getElementById('lista-produtos');
    // Seleciona a área do carrinho onde os produtos serão adicionados

    // Adiciona o novo produto ao carrinho, preservando os anteriores
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
    <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R${preco}</span>
  </section>`;

    totalGeral = totalGeral + preco;
    // Soma o novo valor ao total geral do carrinho

    let campoTotal = document.getElementById('valor-total');
    // Seleciona o campo onde aparece o total

    campoTotal.textContent = `R$ ${totalGeral}`;
    // Atualiza o texto exibido com o novo total

    document.getElementById('quantidade').value = 0;
    // Reseta o campo de quantidade para 0
}

function limpar() {
    // Função responsável por zerar o carrinho

    totalGeral = 0;
    // Zera o total acumulado

    document.getElementById('lista-produtos').innerHTML = '';
    // Apaga todos os produtos da lista

    document.getElementById('valor-total').textContent = 'R$0';
    // Atualiza o texto para zerar o total exibido
}

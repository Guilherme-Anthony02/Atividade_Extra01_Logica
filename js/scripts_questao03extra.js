/// PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

// CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    // Capturando os valores do formulário
    let nomeProduto = form_num.get('produto')
    let valorCompra = parseFloat(form_num.get('valorCompra'))

    let taxaLucro = 0

    // Lógica para definir a porcentagem de lucro baseada na tabela
    if (valorCompra < 10.00) {
        taxaLucro = 0.70 // 70%
    } else if (valorCompra <= 30.00) {
        taxaLucro = 0.50 // 50%
    } else if (valorCompra <= 50.00) {
        taxaLucro = 0.40 // 40%
    } else {
        taxaLucro = 0.30 // 30%
    }

    // Calculando o valor final da venda
    let valorVenda = valorCompra + (valorCompra * taxaLucro)

    divResultado.innerHTML = `Produto: ${nomeProduto} <br> Valor de Venda: ${valorVenda.toFixed(2)}`
})
/// PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

// CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    // Capturando os valores digitados no formulário
    let codigo = form_num.get('codigo')
    let senha = form_num.get('senha')

    // Variável para armazenar a mensagem final
    let mensagem = ""

    // Credenciais válidas: Código "ABCD1234" e Senha 1234
    if (codigo === "ABCD1234" && Number(senha) === 1234) {
        mensagem = "ACESSO PERMITIDO"
    } else {
        mensagem = "ACESSO NEGADO"
    }

    divResultado.innerHTML = `${mensagem}`
})
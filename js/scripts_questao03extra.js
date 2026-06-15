/// PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

// CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    
    let numero = parseFloat(form_num.get('numero'))

    if(numero % 3 == 0 && numero % 7 == 0)
        numero = " é divisível por 3 e 7"
    else if(numero !== 0)
        numero = "não é divisível por 3 e 7"   
        
    divResultado.innerHTML = `O número informado ${numero}.`
})
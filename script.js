let resultado = document.querySelector('#resultado')

function exibirNome(){
    let nome = document.querySelector(`#nome`).value
    alert(nome)
}

function somar(){
    let valA = Number (document.querySelector(`#valorA`).value)
    let valB = Number (document.querySelector(`#valorB`).value)
    return resultado.innerHTML = valA + valB
}

function mult(){
    let valA = Number (document.querySelector(`#valorA`).value)
    let valB = Number (document.querySelector(`#valorB`).value)
    return resultado.innerHTML = valA * valB
}

function sub(){
    let valA = Number (document.querySelector(`#valorA`).value)
    let valB = Number (document.querySelector(`#valorB`).value)
    return resultado.innerHTML = valA - valB
}

function div(){
    let valA = Number (document.querySelector(`#valorA`).value)
    let valB = Number (document.querySelector(`#valorB`).value)
    return resultado.innerHTML = valA / valB
}
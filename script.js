
function exibirNome(){
    let nome = document.querySelector(`#nome`).value
    alert(nome)
}

function somar(){
    let valA = Number (document.querySelector(`#valorA`).value)
    let valB = Number (document.querySelector(`#valorB`).value)
    alert(valA + valB)
}

function mult(){
    let valA = Number (document.querySelector(`#valorA`).value)
    let valB = Number (document.querySelector(`#valorB`).value)
    alert(valA * valB)
}

function sub(){
    let valA = Number (document.querySelector(`#valorA`).value)
    let valB = Number (document.querySelector(`#valorB`).value)
    alert(valA - valB)
}

function div(){
    let valA = Number (document.querySelector(`#valorA`).value)
    let valB = Number (document.querySelector(`#valorB`).value)
    alert(valA / valB)
}
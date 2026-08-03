const button = document.querySelector(".button")
const srcColor = document.querySelector(".src-color")
const containerColor = document.querySelector(".container-color")



function gerarCor(){
    const cor = "#" + Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0");

    srcColor.textContent = cor
    containerColor.style.backgroundColor = cor
}



button.addEventListener('click', gerarCor)
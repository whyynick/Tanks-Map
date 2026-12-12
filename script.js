
let botaoProximo = document.querySelector(".proximo")

let botaoAnterior = document.querySelector(".anterior")

const listaImagens = document.querySelectorAll("img")

const tamanhoLista = listaImagens.length

let contador = 0

console.log(tamanhoLista)

botaoProximo.onclick = function passarSlide() {
    document.querySelector("img.active").classList.remove("active")

    if (contador == tamanhoLista - 1) {
        contador = 1
    } else {
        contador += 1
    }
    console.log(contador)

    let imagemAtual = listaImagens[contador]
    imagemAtual.classList.add("active")
}

botaoAnterior.onclick = function voltarSlide() {
    document.querySelector("img.active").classList.remove("active")

    if (contador == 1) {
        contador = (tamanhoLista - 1)
    } else {
        contador -= 1
    }

    let imagemAtual = listaImagens[contador]
    imagemAtual.classList.add("active")
}

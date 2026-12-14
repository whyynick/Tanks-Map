const expandirMenu = document.querySelector(".menuArrow")

const navLinks = document.querySelector(".navLinks")

let botaoProximo = document.querySelector(".proximo")

let botaoAnterior = document.querySelector(".anterior")

const listaImagens = document.querySelectorAll("img")

const tamanhoLista = listaImagens.length

//Menu navbar

expandirMenu.onclick = function mostrarOpcoes() {
    const seta = document.getElementById("menu-arrow")

    if (navLinks.classList.contains("hidden")) {
        seta.textContent = ("CATEGORIAS ▲")
        navLinks.classList.remove("hidden")
        navLink.classList.remove("hidden")
    } else {
        seta.textContent = ("CATEGORIAS ▼")
        navLinks.classList.add("hidden")
        navLink.classList.add("hidden")
    }
}


let contador = 0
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

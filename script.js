// =============================
// Seleção de elementos do DOM
// =============================

// =============================
// Mudar fundo da página (27 cores)
// =============================

const cores = [
"#FF5733","#33FF57","#3357FF","#FF33A8","#A833FF","#33FFF6",
"#FF8C33","#8CFF33","#338CFF","#FF3380","#8033FF","#33FFCC",
"#FFB533","#B5FF33","#33B5FF","#FF3366","#6633FF","#33FF99",
"#FFD133","#D1FF33","#33D1FF","#FF334C","#4C33FF","#33FF66",
"#FFE933","#E9FF33","#33E9FF"
]


const texto = document.getElementById("texto")

const btnTrocarTexto = document.getElementById("btnTrocarTexto")
const btnMudarCor = document.getElementById("btnMudarCor")
const btnToggle = document.getElementById("btnToggle")
const btnAdicionar = document.getElementById("btnAdicionar")
const btnFundo = document.getElementById("btnFundo")

const container = document.getElementById("container")

const inputTexto = document.getElementById("inputTexto")
const btnMostrarTexto = document.getElementById("btnMostrarTexto")
const saidaTexto = document.getElementById("saidaTexto")


// =============================
// Alterar texto
// =============================

btnTrocarTexto.addEventListener("click", () => {

    texto.textContent = "O texto foi alterado com JavaScript!"

})


// =============================
// Mudar cor do texto
// =============================

btnMudarCor.addEventListener("click", () => {

    texto.classList.toggle("destacado")

})


// =============================
// Mostrar ou esconder elemento
// =============================

btnToggle.addEventListener("click", () => {

    texto.classList.toggle("oculto")

})


// =============================
// Adicionar elemento no DOM
// =============================

btnAdicionar.addEventListener("click", () => {

    const novoParagrafo = document.createElement("p")

    novoParagrafo.textContent =
        "Novo elemento criado! Clique para remover."

    // remover ao clicar

    novoParagrafo.addEventListener("click", () => {

        novoParagrafo.remove()

    })

    container.appendChild(novoParagrafo)

})


// =============================
// Mudar fundo da página
// =============================


btnFundo.addEventListener("click", () => {

    const indice = Math.floor(Math.random() * cores.length)

    document.body.style.backgroundColor = cores[indice]

})


// =============================
// Mostrar texto digitado
// =============================

btnMostrarTexto.addEventListener("click", () => {

    const textoDigitado = inputTexto.value

    saidaTexto.textContent = textoDigitado

})
let numero = 0;

const imagens = [
    "img/inocente.webp",
    "img/bagunca.webp",
    "img/deitado.webp",
    "img/dormindo.webp",
    "img/dormindobemdoido.webp",
    "img/dormindocomgravata.webp",
    "img/fofo.webp",
    "img/gamer.webp",
    "img/mechendonocelular.webp",
    "img/modelo.webp"
];

const textos = [
    "Gael modo inocente ativado.",
    "Gael depois da bagunça 😈",
    "Gael só relaxando.",
    "Gael dormindo profundamente.",
    "Gael dormindo muito doido 😂",
    "Gael dormindo elegante de gravata.",
    "Gael nível fofura máximo.",
    "Gael gamer profissional 🎮",
    "Gael mexendo no celular escondido.",
    "Gael modelo internacional 🐶✨"
];

function voltarHome(){
    document.getElementById("fotos").classList.remove("ativa");
    document.getElementById("home").classList.add("ativa");
}

function irParaFotos(){
    document.getElementById("home").classList.remove("ativa");
    document.getElementById("fotos").classList.add("ativa");
}

function proximaFoto() {
document.getElementById("foto").style.opacity = 0;

setTimeout(() => {
    document.getElementById("foto").src = imagens[numero];
    document.getElementById("descricao").innerText = textos[numero];
    document.getElementById("foto").style.opacity = 1;
}, 200);
    numero++;

    if(numero >= imagens.length){
        numero = 0;
    }

    document.getElementById("foto").src = imagens[numero];
    document.getElementById("descricao").innerText = textos[numero];
}
function adicionarComentario(){

    const nome = document.getElementById("nome").value;
    const comentario = document.getElementById("comentario").value;

    if(nome === "" || comentario === ""){
        alert("Preencha tudo 😡");
        return;
    }

    const novoComentario = {
        nome: nome,
        texto: comentario
    };

    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

    comentarios.push(novoComentario);

    localStorage.setItem("comentarios", JSON.stringify(comentarios));

    mostrarComentarios();

    document.getElementById("nome").value = "";
    document.getElementById("comentario").value = "";
}
function mostrarComentarios(){

    const lista = document.getElementById("listaComentarios");
    lista.innerHTML = "";

    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

    comentarios.forEach(c => {
        const novoComentario = document.createElement("div");
        novoComentario.classList.add("comentarioItem");

        novoComentario.innerHTML =
            "<strong>" + c.nome + ":</strong><br>" + c.texto;

        lista.appendChild(novoComentario);
    });
}

window.onload = function(){
    mostrarComentarios();
};
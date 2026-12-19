/*ver se o botao foi precionado
pegar as informações 
armazenalas em uma variavel
*/
let btnConfirmar = document.getElementById("confirm");

function confirmar() {
    const cod = document.getElementById("codigo").value;
    const desc = document.getElementById("descricao").value;
    const nome = document.getElementById("nome").value;
    const cat = document.getElementById("categoria").value;
    const est = document.getElementById("estoque").value;
    const val = document.getElementById("valor").value;
    const fotos = document.getElementById("imagem").files[0];

    localStorage.setItem("codigo", cod);
    localStorage.setItem("descricao", desc);
    localStorage.setItem("nome", nome);
    localStorage.setItem("categoria", cat);
    localStorage.setItem("estoque", est);
    localStorage.setItem("valor", val);
    localStorage.setItem("imagem", fotos);
    console.log(cod, desc, nome, cat, est, val, fotos)
}

document.getElementById("codigo").value = localStorage.getItem("codigo");
document.getElementById("descricao").value = localStorage.getItem("descricao");
document.getElementById("nome").value = localStorage.getItem("nome");
document.getElementById("categoria").value = localStorage.getItem("categoria");
document.getElementById("estoque").value = localStorage.getItem("estoque");
document.getElementById("valor").value = localStorage.getItem("valor");
document.getElementById("imagem").files[0] = localStorage.getItem("imagem");


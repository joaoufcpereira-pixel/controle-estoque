let produtos = [];

function adicionarProduto() {
    const nome = document.getElementById("produto").value;
    const quantidade = document.getElementById("quantidade").value;

    if (nome.trim() === "" || quantidade === "" || Number(quantidade) <= 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    produtos.push({
        nome: nome,
        quantidade: Number(quantidade)
    });

    mostrarProdutos();

    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = "";
}

function mostrarProdutos() {
    const lista = document.getElementById("lista");

    lista.innerHTML = "";

    produtos.forEach(function(item) {
        const li = document.createElement("li");

        li.textContent = item.nome + " - Quantidade: " + item.quantidade;

        lista.appendChild(li);
    });
}

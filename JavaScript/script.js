document.getElementById("btnMostrar").addEventListener("click", function(){
    const valor = document.getElementById("entrada").value;
    const resultado = document.getElementById("resultado");

    const novoP = document.getElementById("p");
    novoP.textContent = "Você digitou: " + valor;

    resultado.appendChild(novoP);
});

document.getElementById("btnLimpar").addEventListener("click", function(){
    document.getElementById("resultado").innerHTML = "";
});

let contador = 0;

function atualizarContador(){
    document.getElementById("contador").textContent = contador;
};

document.getElementById("btnMais").addEventListener("click", function(){
    contador++;
    atualizarContador();
});

document.getElementById("btnMenos").addEventListener("click", function(){
    contador--;
    atualizarContador();
})

document.getElementById("btnZerar").addEventListener("click", function(){
    contador = 0;
    atualizarContador();
})
function gerarTabuada() {
    var numero = document.getElementById("numero").value;
    var resultado = document.getElementById("resultado");

    if (numero === "" || numero < 1 || numero > 10 || numero % 1 !== 0) {
        resultado.textContent = "Entrada Inválida";
    } else {
        var tabuada = "";

        for (var i = 1; i <= 10; i++) {
            tabuada += numero + " x " + i + " = " + (numero * i) + "<br>";
        }

        resultado.innerHTML = tabuada;
    }
}

// Espera o clique no botão para calcular o IMC
document.getElementById("calcular").addEventListener("click", function() {

    // Captura os valores dos inputs
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    // Verifica se os valores são válidos
    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        alert("Por favor, insira valores válidos para peso e altura!");
        return;
    }

    // Fórmula do IMC
    let imc = peso / (altura * altura);

    // Exibe o resultado com 2 casas decimais
    document.getElementById("resultado").textContent = "Seu IMC é: " + imc.toFixed(2);

    // Classificação do IMC
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 24.9) {
        classificacao = "Peso normal";
    } else if (imc < 29.9) {
        classificacao = "Sobrepeso";
    } else if (imc < 34.9) {
        classificacao = "Obesidade grau I";
    } else if (imc < 39.9) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III (grave)";
    }

    // Exibe a classificação
    document.getElementById("classificacao").textContent = "Classificação: " + classificacao;
});

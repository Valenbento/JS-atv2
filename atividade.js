// ex 1
// Leitura dos valores
let A = Number(prompt("Digite o valor de A:"))
let B = Number(prompt("Digite o valor de B:"))
let C = Number(prompt("Digite o valor de C:"))

// Coloca os valores em um array e ordena em ordem decrescente
let lados = [A, B, C]
lados.sort(function(a, b) {
    return b - a
})

// Após ordenar
A = lados[0]
B = lados[1]
C = lados[2]

// String para acumular as respostas
let resultado = ""

// Verifica se forma triângulo
if (A >= B + C) {
    resultado = "NAO FORMA TRIANGULO"
} else {
    // Classificação pelos ângulos
    if (A * A === B * B + C * C) {
        resultado += "TRIANGULO RETANGULO\n"
    } else if (A * A > B * B + C * C) {
        resultado += "TRIANGULO OBTUSANGULO\n"
    } else if (A * A < B * B + C * C) {
        resultado += "TRIANGULO ACUTANGULO\n"
    }

    // Classificação pelos lados
    if (A === B && B === C) {
        resultado += "TRIANGULO EQUILATERO"
    } else if (A === B || B === C || A === C) {
        resultado += "TRIANGULO ISOSCELES"
    }
}

// Exibe o resultado
alert(resultado)

// ex.2
let contador = 0;

for (let i = 1; i <= 5; i++) {
    let numero = Number(prompt("Digite o " + i + "º número:"));

    if (numero % 2 === 0) {
        contador++;
    } else {
        // não faz nada
    }
}

alert(contador + " valores pares");


// ex.3
let X = Number(prompt("Digite um valor inteiro:"));

let resultado = "";

// Percorre de 1 até X
for (let i = 1; i <= X; i++) {
    // Verifica se é ímpar
    if (i % 2 !== 0) {
        resultado += i + "\n";
    }
}

// Exibe todos os ímpares
alert(resultado);

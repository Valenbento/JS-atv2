const prompt = require("prompt-sync")();

let A = Number(prompt("Digite o primeiro valor: "));
let B = Number(prompt("Digite o segundo valor: "));
let C = Number(prompt("Digite o terceiro valor: "));

let valores = [A, B, C];
valores.sort((a, b) => b - a);

A = valores[0];
B = valores[1];
C = valores[2];

if (A >= B + C) {
    console.log("NAO FORMA TRIANGULO");
} else {

    if (A * A === B * B + C * C) {
        console.log("TRIANGULO RETANGULO");
    } else if (A * A > B * B + C * C) {
        console.log("TRIANGULO OBTUSANGULO");
    } else {
        console.log("TRIANGULO ACUTANGULO");
    }

    if (A === B && B === C) {
        console.log("TRIANGULO EQUILATERO");
    } else if (A === B || A === C || B === C) {
        console.log("TRIANGULO ISOSCELES");
    }
}

//Desenvolva um algoritmo que leia 3 valores inteiros A, B e C e imprima na tela se a soma de A + B é maior, menor ou igual a C.

const leia = require("readline-sync");

let number_a = leia.questionFloat("informe o numero para A: "), number_b = leia.questionFloat("informe um numero para B: "), number_c = leia.questionFloat("informe um numero para C: ");


if (number_a + number_b == number_c){
    console.log("A soma de A e B é igual que C.");
}
else if (number_a + number_b > number_c){
    console.log("A soma de A e B é maior que C.");
}
else {
    console.log("A soma de A e B é menor que C.")
}
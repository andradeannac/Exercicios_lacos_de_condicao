// Escreva um algoritmo que leia um número inteiro via teclado e mostre na tela uma mensagem indicando se este número é par ou ímpar e se o número é positivo ou negativo. Veja os exemplos abaixo:

const leia = require("readline-sync");

number = leia.questionInt("Digite um numero inteiro: ");

if (number % 2 == 0){
    console.log("o seu número é par");
}
else {
    console.log("o seu número é impar");
}

if (number == 0){
    console.log("Seu número é o zero");
}
else if (number > 0){
    console.log("Seu número é positivo");
}
else{
    console.log("Seu número é negativo");
}
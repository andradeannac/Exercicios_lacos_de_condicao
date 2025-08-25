// Com base na tabela abaixo, escreva um algoritmo que simule uma Calculadora simples. O programa deverá ler dois números reais: numero1 e numero2, e na sequência ler o Código da operação matemática (número inteiro entre 1 e 4). A seguir, mostre na tela o resultado da operação entre os 2 números. Caso o número da operação esteja fora do intervalo entre 1 e 4, mostre a mensagem na tela Operação Inválida!

const leia = require("readline-sync");

number_1 = leia.questionInt("escolha um numero: ");
number_2 = leia.questionInt("escolha ou numero: ");
opcao = leia.questionInt("Escolha a operacao que deseja realizar\n1 - Soma\n2 - Subtracao\n3 - Multiplicacao\n4 - Divisao:\n");

console.log(opcao)

switch(opcao){
    case 1:
        console.log("O resultado da sua operacao e: " + (number_1 + number_2));
    break;
    case 2:
        console.log("O resultado da sua operacao e: " + (number_1 - number_2));
    break;
    case 3:
        console.log("O resultado da sua operacao e: " + (number_1 * number_2));
    break;
    case 4:
        console.log("O resultado da sua operacao e: " + (number_1 / number_2));
    break;
    default:
        console.log("Opcao invalida");
}
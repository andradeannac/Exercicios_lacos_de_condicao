//Com base na tabela abaixo, escreva um algoritmo que leia o código de um item (número inteiro entre 1 e 6) e a quantidade comprada deste item (número inteiro). A seguir, mostre na tela o valor total da conta e o nome do produto que foi comprado.

const leia = require("readline-sync");

console.log("Cardapio\n1 - Cachorro-quente\n2 - X-salada\n3 - X-bacon\n4 - Bauru\n5 - Refrigerante\n6 - Suco de laranja");

opcao = leia.questionInt("escolha o numero do produto que deseja: ");
qtd = leia.questionInt("Digite a quantidade a ser comprada: ");

switch(opcao){
    case 1:
        console.log(`Voce comprou ${qtd} cachorro-quente(s), o valor da sua compra é de: R$` + qtd*10);
    break;
    case 2:
        console.log(`Voce comprou ${qtd} X-salada(s), o valor da sua compra é de: R$` + qtd*15);
    break;
    case 3:
        console.log(`Voce comprou ${qtd} X-bacon(s), o valor da sua compra é de: R$` + qtd*18);
    break;
    case 4:
        console.log(`Voce comprou ${qtd} Bauru(s), o valor da sua compra é de: R$` + qtd*12);
    break;
    case 5:
        console.log(`Voce comprou ${qtd} refrigerante(s), o valor da sua compra é de: R$` + qtd*8);
    break;
    case 6:
        console.log(`Voce comprou ${qtd} Suco(s) de Laranja, o valor da sua compra é de: R$` + qtd*13);
    break;
    default:
        console.log("Opcao invalida");
}
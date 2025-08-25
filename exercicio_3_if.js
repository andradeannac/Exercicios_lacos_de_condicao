// Para doar sangue é necessário ter entre 18 e 69 anos. Pessoas com idade entre 60 e 69 anos, só podem doar sangue se não for a sua primeira doação. Escreva um Algoritmo que leia via teclado o nome do doador (string), a idade (número inteiro) do doador e se já fez outras doações de sangue (boolean). Conforme as Regras para a doação de sangue citadas acima, mostre na tela se o doador está Apto ou Não Apto para doar sangue.

const leia = require("readline-sync");

console.log("CADASTRO PARA SER DOADOR DE SANGUE")

let name = leia.question("Digite seu nome: "), age = leia.questionInt("Digite sua idade: "), first_time = leia.question("E a sua primeira doacao?\nS - sim\nN - nao:\n");

if (age >= 18 && age < 60){
    console.log(`Parabens, ${name}, cadastro de doador realizado com sucesso`);
}
else if (age >= 60 && age <= 69 && first_time.toUpperCase() == "N"){
    console.log(`Parabens, ${name}, cadastro de doador realizado com sucesso`);
}
else{
    console.log(`Sinto muito, ${name}, nao e possivel fazer o cadastro`);
}
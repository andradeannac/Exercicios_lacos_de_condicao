//Escreva um algoritmo que leia 3 palavras (string), que definem as características de um tipo de animal, segundo o diagrama abaixo, que deve ser lido da esquerda para a direita.

const leia = require("readline-sync");

console.log("Pense em um animal dentro as seguintes opcoes: Aguia, Pomba, Homem, Vaca, Pulga, Lagarta, Sanguessuga ou Minhoca");

let vert_invert = leia.question("O seu animal e vertebado ou invertebrado? ");

if(vert_invert.toLowerCase() == "vertebrado"){
    let ave_mam = leia.question("Seu animal e ave ou mamifero? ");
    if (ave_mam.toLowerCase() == "ave"){
        let carn_oni = leia.question("Seu animal e carnivoro ou onivoro? ");
        if (carn_oni.toLowerCase() == "carnivoro" ){
            console.log("Seu animal e a aguia");
        }
        else if (carn_oni.toLowerCase() == "onivoro"){
            console.log("Seu animal e a Pomba");
        }
        else{
            console.log("Nao consegui identificar");
        }
    }
    else if (ave_mam.toLowerCase() == "mamifero"){
        let carn_oni = leia.question("Seu animal e herbivoro ou onivoro? ");
        if (carn_oni.toLowerCase() == "herbivoro" ){
            console.log("Seu animal e a vaca");
        }
        else if (carn_oni.toLowerCase() == "onivoro"){
            console.log("Seu animal e o homem");
        }
        else{
            console.log("Nao consegui identificar");
        }
    }
}
else if (vert_invert.toLowerCase() == "invertebrado"){
    let ins_ana = leia.question("Seu animal e inseto ou analideo? ");
    if (ins_ana.toLowerCase() == "inseto"){
        let hema_herb = leia.question("Seu animal e hematogafo ou herbivoro? ");
        if (hema_herb.toLowerCase() == "hematogafo" ){
            console.log("Seu animal e a pulga");
        }
        else if (hema_herb.toLowerCase() == "herbivoro"){
            console.log("Seu animal e a lagarta");
        }
        else{
            console.log("Nao consegui identificar");
        }
    }
    else if (ins_ana.toLowerCase() == "analideo"){
        let hema_oni = leia.question("Seu animal e hematogafo ou onivoro? ");
        if (hema_oni.toLowerCase() == "hematogafo" ){
            console.log("Seu animal e a sanguessuga");
        }
        else if (hema_oni.toLowerCase() == "onivoro"){
            console.log("Seu animal e a minhoca");
        }
        else{
            console.log("Nao consegui identificar");
        }
    }
}
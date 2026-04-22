/*  COPIE E COLE ESTE ENUNCIADO NO VSCODE! (arquivo .js)
Prova prática de recuperação do nivelamento (AV1) + prova (AV2).
Pode consultar o seu GitHub ou o do professor: https://github.com/profpatrickoli
Cópia de outros colegas ou uso de outros sites na internet (Google, IA, etc) = zero na recuperação! */

/* 1) (0,5 p) Crie variáveis para armazenar seu nome, altura, série e turma. Após isso, mostre no terminal uma mensagem personalizada se apresentando. */

console.log("olá mundo!")
nome = "kayke"
altura = 1.62
serie = "3 ano do enensino medio"
turma = "DSC"
console.log("meu nome é "+ nome, "minha altura é "+ altura,"minha serie é "+serie, "minha turma é "+turma,)

/* 2) (0,5 p) Crie uma lista com 3 esportes que você gosta */


const esportes = ["futsal", "futbol", "futvolei",]
   console.log(esportes)


/* 3) (1,0 p) Crie uma condição que verifica se você é maior que o professor Patrick, que possui 1.73 de altura */

if (altura < 1.73) {
    console.log("Você é menor que o professor patrick")
} else {
    console.log("voce é maior que o professor patrick")
}

/* 4) (1,0 p) Crie uma função que mostre os 3 esportes no terminal. Use o laço de repetição que preferir. */

let contador = 0
while(contador < esportes.length){
  console.log(esportes[contador])
  contador = contador + 1 
}

/* 5) (1,0 p) Crie um código que verifica se o esporte "natação" existe na lista criada da questão 2. */

while(contador < esportes.length){
  console.log(esportes[contador])
  contador = contador + 1 
if ("nataçao" == esportes, indice = 1) 
    console.log( "nataçao existe na lista")
else 
    console.log ("nataçao nao existe na lista")
}


/* 6) (1,0 p) Crie um laço de repetição que conta de 0 até -10 */

for (let i = 0; i <=    10; i++) {
    console.log(i);
}


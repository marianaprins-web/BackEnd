console.log("Aetheris Engine API iniciada com sucesso")

let playerHP: number=100 // A variavel "playerHP" está declarada
let IaAlive: boolean=true
let acaoSelecionada: number=2
const ClasseHeroi: string="Villager"

playerHP = 50 // Mudei o valor da variavel 

// IF - IF ELSE - ELSE    !ELIF NÃO EXISTE! -> if else funciona --------
if(acaoSelecionada == 1){
    console.log("Ação: Atacar!")
} else if (acaoSelecionada == 2){
    console.log("Ação: Defender!")
}else{
    console.log("Ação Inválida!")
}

// SWITCH - Tipo um if -------------------------------------------------
    // case -> se caso isso, então isso
switch(acaoSelecionada) {
    case 1:
        console.log("Ação: Atacar!")
        break
    case 2:
        console.log("Ação: Defender!")
        break
    default:
        console.log("Ação inválida")
}

let HpChefe: number=150 

console.log("Batalha contra o chefe inicidada!")

// Remetição WHILE -----------------------------------------------------
while(HpChefe > 0 ){
    console.log("Batendo no chefe...");
    HpChefe -= 25;
}

console.log("Chefe derrotado!")

// Repetição FOR -------------------------------------------------------

HpChefe = 150

for(let i: number = 0; HpChefe>0; i++ ){ //Praticamente igual em todos
    console.log("Soquinho no chefe...")
    HpChefe -=50
}
console.log("Chefe derrotado!")

// Colacando variaveis no console.log

console.log("HP Chefe: " + HpChefe) // Concatenação 

console.log("HP Chefe: ", HpChefe) // Apresenta na sequencia

console.log(`HP Chefe: ${HpChefe}. \n O chefe foi derrotado`) // Poe junto e usa ``

// Funções -------------------------------------------------------------
// 1° Jeito - Não muito
/*function CalcularDano(Forca: number, multiplicador: number):number{
    return Forca*multiplicador
}
console.log(`Dano ${CalcularDano(20,2)}`)*/

//2° Jeito - Arrow function - Mais usada
const CalcularDano = (Forca: number, multiplicador: number):number =>{
    return Forca*multiplicador
}
console.log(`Dano ${CalcularDano(20,2)}`)

//______________________________________________________________________
// 17/08

//ARRAY ----------------------------------------------------------------
let mochila: string[ ] = ["Poção","Espada"]
// console.log(mochila[0])

mochila.push("Chave")
// mochila.pop ( )
for(let i:number =0; i<mochila.length; i++) {
    console.log(mochila[i])
}

//OBJETOS LITERAIS ----------------------------------------------------
let jogador ={
    nome: "Arthur",
    vida: 100,
    vivo: true
}

console.log(jogador.nome)
console.log(jogador.vida)
console.log(jogador.vivo)

  // INTERFACE ---------------------------------------------------------
interface Monstro {
    nome: string,
    hp: number
}

let chefe: Monstro = {
    nome: "Troll",
    hp: 200
}
 
console.log(chefe)


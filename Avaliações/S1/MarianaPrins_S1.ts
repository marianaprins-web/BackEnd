// Questão 01:

// 1. npm init -y 
// 2. npm install typescript tsx @types/node
// 3. npx tsc --init  


// Questão 02: 

const Nome: string="Alice"
let Vida: number=100
let Vivo_Morto: boolean

// Questão 03:

if( Vida<=0 ){
    console.log(`O Gladiador ${Nome} caiu na arena!`)
} else {
    console.log(`O Gladiador ${Nome} continua de pé com ${Vida} de HP.`)
}

// Questão 04:

for(let i: number=1; i<=5; i++) {
    console.log(`Golpe ${i} desferido no boneco! Ganhou +10 CP.`)
}


// Questã0 05:

let calcularDanoCritico = (danoBase: number, multiplicador: number) => {
    return danoBase*multiplicador

}

let DanoFinal = calcularDanoCritico(50,2)
console.log(`${DanoFinal} de dano crítico!`)

// Correção______________________________________________________________

// Questão 01:

// 1. npm init -y 
// 2. npm install typescript tsx @types/node --save dev
// 3. npx tsc --init  

// Questão 02:
const nome: string = "MaximusFelipos"
let HP: number = 100
let statusVida: boolean = true

console.log(`Nome: ${nome}\nHP: ${HP}\nStatus: ${statusVida}`)

// Questão 04:
for(let i: number = 1; i<=5; i++)(
    console.log(`Golpe ${i} desferido no boenco! Ganhou +10XP`)
)
''
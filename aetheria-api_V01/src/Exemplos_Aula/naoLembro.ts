let forca: number=50
let multi: number=1.5
let dano_total: number=0

dano_total=forca*multi

console.log(`O dano recebido foi de ${dano_total}`)

// _________________________________________________

let numeroSort: number=4

if(numeroSort <= 10){
    console.log("Item Lendario")

} else if(numeroSort <= 50){
    console.log("Item Raro")
} else {
    console.log("item Comum")
}

//__________________________________________________

let XPAcumulado: number=0

for(let i: number=1; i<=5; i++){
    XPAcumulado += 15
    console.log(`XP acumulado: ${XPAcumulado}`)
}

//__________________________________________________

const SaudarJog =(nome: string): void => {
    console.log(`Olá, ${nome}`)
}
SaudarJog("Arthur")

//__________________________________________________

const CalcularPreco =(ValorBase: number):number=>{
    return ValorBase*1.20
}
let preco_final = CalcularPreco(100)

console.log(`Preço com inspostos: R$${preco_final},00`)
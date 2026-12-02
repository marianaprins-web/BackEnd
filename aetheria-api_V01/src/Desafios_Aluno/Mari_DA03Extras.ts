// // Exercícios Extras de Fixação: POO Avançada---------------------------------

// //missão 01____________________________________________________________

// enum tipoCombustivel{
//     Gasolina,
//     Alcool,
//     Diesel,
//     Eletrico
// }

// //missão 02____________________________________________________________

// class Veiculo{
//     protected marca:string
//     protected modelo: string
//     protected velocidadeAtual: number
//     public combustivel: tipoCombustivel

//     constructor(veiMarca: string, veiModelo: string, veiCombus:tipoCombustivel){
//         this.marca = veiMarca
//         this.modelo = veiModelo
//         this.combustivel = veiCombus
//         this.velocidadeAtual = 0
//     }

//     public acelerar():void{
//         console.log(`O veículo acelerou!`)
//     }
// // Desafio bônus
//     frear(){
//         if(this.velocidadeAtual <  0){
//             console.log(`Seu veiculo está parado! \n Provavel que esteja sem combustível`)
//         }else{
//             console.log(`Seu veiculo está andando!`)
//         }
//     }
// }

// //missão 03____________________________________________________________
// // 01
// class Carro extends Veiculo{
//     public numeroDePortas: number

//     constructor(carNumPorta: number, carMarca: string, carModelo:string, carTipoCombus: tipoCombustivel){
//         super(carMarca, carModelo, carTipoCombus)
//         this.numeroDePortas = carNumPorta
//     }

//     //missão 04____________________________________________________________
//     acelerar(){
//         this.velocidadeAtual += 20
//         console.log (`O carro ${this.marca} acelerou suavemente para ${this.velocidadeAtual} km/h`)
//     }

// }
// // 02
// class Moto extends Veiculo{
//     public cilindradas:  number

//     constructor(moCilin: number, moMarca: string, moModelo: string, moTipoCombus: tipoCombustivel){
//         super(moMarca, moModelo, moTipoCombus)
//         this.cilindradas = moCilin
//     }
//     //missão 04____________________________________________________________

//     acelerar(){
//         this.velocidadeAtual += 40
//         console.log(`A moto ${this.marca} cortou o giro e saltou para ${this.velocidadeAtual} km/h`)
//     }
// }

// //missão 05____________________________________________________________

// let Honda = new Carro(4, `Honda`, `Civic`,tipoCombustivel.Gasolina )
// let Yamaha = new Moto(900, `Yamaha`, `MT-09`,tipoCombustivel.Gasolina )

// Honda.frear()

// const garagem: Veiculo[] = []
// garagem.push(Honda, Yamaha)

// garagem.forEach((veiculo) => {
//     veiculo.acelerar()
// })

// CORREÇÃO 

enum  TipoCombustivel{
    GASOLINA = "GASOLINA",
    ALCOOL = "ALCOOL",
    DIESEL = "DIESEL",
    ELETRICO = "ELETRICO"
}

class Veiculos{
    protected marca: string
    protected modelo: string
    protected velocidadeAtual: number
    public combustivel: TipoCombustivel

    constructor(marcaVeiculo:string, modeloVeiculo:string, combustivelVeiculo:TipoCombustivel){ // O que fica nos () são as informações que não sei o o valor
        this.marca = marcaVeiculo
        this.modelo = modeloVeiculo
        this.combustivel = combustivelVeiculo
        this.velocidadeAtual = 0
    }
    // Geralmente os metodos são public
    public acelerar():void{
        console.log("O veículo acelerou!")
    }

    public frear():void{
        this.velocidadeAtual -= 10
        if (this.velocidadeAtual < 0){
            this.velocidadeAtual = 0
        }
        console.log(`O veículo freou! Velocidade atual: ${this.velocidadeAtual}km/h`)
    }
}
class Carro extends Veiculos{
    public numeroDePortas: number

    constructor(numeroDePortasCarro: number, marcaCarro:string, modeloCarro:string, combustivelCarro: TipoCombustivel){
        super(marcaCarro, modeloCarro, combustivelCarro)
    this.numeroDePortas = numeroDePortasCarro
    }
    
    public acelerar(): void {
        this.velocidadeAtual += 20
        console.log(`O carro ${this.marca} ${this.modelo} acelerou suavemente para ${this.velocidadeAtual} km/h.`)
    }
}

class Moto extends Veiculos{
    public cilindradas: number

     constructor(cilindradasMoto: number, marcaMoto:string, modeloMoto:string, combustivelMoto: TipoCombustivel){
        super(marcaMoto, modeloMoto, combustivelMoto)
        this.cilindradas = cilindradasMoto
    }

    public acelerar(): void {
         this.velocidadeAtual += 40
         console.log(`A moto ${this.marca} ${this.modelo} cortou o giro e saltou para ${this.velocidadeAtual} km/h.`)
    }
}

const MeuCarro = new Carro(4, "Honda", "Civic", TipoCombustivel.GASOLINA)
const MinhaMoto = new Moto (900, "Yamaha", "MT-09", TipoCombustivel.GASOLINA)

const garagem: Veiculos[] = [MeuCarro, MinhaMoto]

garagem.forEach(veiculo => {
    veiculo.acelerar()
})

MeuCarro.frear()
MeuCarro.frear()

// // Exercícios Extras 2: Sistema Bancário--------------------------------------

// //missão 01____________________________________________________________

// enum TipoConta{
//     Corrente,
//     Poupanca,
//     Salario
// }

// //missão 02____________________________________________________________

// class contaBancaria{
//     public titular: string
//     protected saldo: number
//     public tipo: TipoConta

//     constructor(conTitular:string, conTipo:TipoConta){
//         this.titular = conTitular
//         this.tipo = conTipo
//         this.saldo = 0
//     }

//     public sacar(valor:number): void{
//         if (valor <= this.saldo){
//             this.saldo -= valor
//             console.log(`Saque de
// R$ ${valor} realizado com sucesso!.`)
//         } else {
//             console.log(`Saldo insuficiente!`)
//         }
//     }
// // Opcional
//     public depositar(valor:number){
//         this.saldo += valor
//     }
// }

// //missão 03____________________________________________________________
// //01
// class ContaPoupanca extends contaBancaria{
    
//     constructor(pouTitular: string, pouTipo:TipoConta ){
//         super(pouTitular, pouTipo)
//     }

//     renderJuros(){
//         this.saldo *= 1.01
//         console.log(`Rendeu ${this.saldo} R$ de juros`)
//     }
// }

// //02
// class ContaCorrente extends contaBancaria{
//     protected limiteChequeEspecial: number

//     constructor(corTitular: string){
//         super(corTitular, TipoConta.Corrente)
//         this.limiteChequeEspecial = 500
//     }
    
//     sacar(valor:number){
//         if(valor <= this.saldo + this.limiteChequeEspecial){
//             this.saldo = this.saldo - valor
//             console.log(`o saque de ${valor} R$ foi aprovado!\nSaldo atual: ${this.saldo} R$`)
//         } else {
//             console.log(`Limite excercido!`)
//         }
//     }
// }

// //missão 04____________________________________________________________

// let Joao = new ContaPoupanca(`João`, TipoConta.Poupanca)
// Joao.depositar(1000)
// Joao.renderJuros()

// let Maria = new ContaCorrente(`Maria`,)
// Maria.sacar(300)

// const contas: contaBancaria[] = []
// contas.push(Joao, Maria)

// contas.forEach((contaBancaria) => {
//     contaBancaria.titular
//     console.log(`Conta bancaria de ${contaBancaria.titular}`)
// })


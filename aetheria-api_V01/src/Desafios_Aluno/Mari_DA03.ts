// // Missão 03_________________________________________________________
// class Inventario{
//     public capacidadeMaxima: number
//     public itens: string []

//     constructor(nomeInventario: string){
//         this.capacidadeMaxima = 5
//         this.itens = []
//     }

//     adicionarItem(nomeDoItem: string){
//         this.itens.push(nomeDoItem)
    

//     }
    

// }

// // O que preciso antes
// class Entidade_DA{              // Classe : Entidades
//     public nome: string             // Atributos : nome e vida
//     protected vida: number
//     public mochila:Inventario

//     constructor(nomeRecebido: string){
//           this.mochila = new Inventario(`Mochila`)
//           this.nome = nomeRecebido  // This - Usado para referenciar os atributos da classe
//         this.vida = 100
      
//     }
     
//     lerVida(): number{ //Fechadadura de vidro que permite APENAS ler a vida, o get
//         return this.vida
//     }

//     receberDano(dano:number){ //Método, um Setter
//         this.vida -= dano

//         if (this.vida<0){
//             this.vida = 0
//         }
//     }

//     aprensentar (){ // Método
//         console.log (`Olá, meu nome é ${this.nome} e tenho ${this.vida} de vida!`)
//     }
    
//     atacar(){ // Metodo
//         console.log(`${this.nome} desfereriu um ataque básico`)

//     }

//     esquivar(){
//         console.log(`${this.nome} tentou rolar para longe do perigo`)
//     }
// }

// // Missão 01_________________________________________________________

// class Arqueiro extends Entidade_DA{
//     public flechas: number

//     constructor(nomeArqueiro: string){
//         super(nomeArqueiro)
//         this.flechas = 20
//     }

//     atacar(){
//         if(this.flechas > 0){
//             console.log(`${this.nome} disparou uma flecha veloz!`)
//             this.flechas -= 1
//         } else {
//             console.log(`${this.nome} está sem flechas e precisa recarregar!`)
//         }

//     }

//     //esquivar(){

//     }

// // Missão 02_________________________________________________________
// // A classe Arqueiro herdou os atributos e os métodos do classe Entidade, por isso que mesmo sem reescrever o método esquivar, Arqueiro "sabe" o que fazer.
// //}

// // Missão 04__________________________________________________________
// let legolas =  new Arqueiro(`Legolas`);
// for(let i = 0; i < 3; i++){
//     legolas.atacar();
// }

// legolas.esquivar()

// legolas.mochila.adicionarItem("Arco Élfico")

// console.log(`${legolas.nome} tem ${legolas.mochila.itens} na mochila`)

// CORREEÇÃO - 14/09---------------------------------------------------

//Missão 03____________________________________________________________
class Inventario {
    public capacidadeMaxima: number
    public itens: string [] 

    constructor(){
        this.capacidadeMaxima = 5
        this.itens = []
    }

    adicionarItem(nomeDoItem: string){
        if(this.itens.length < this.capacidadeMaxima){
            this.itens.push(nomeDoItem)
            console.log(`${nomeDoItem} foi guardado no mochila`)
        } else {
            console.log(`Mochila cheia`)
        }
    }   
}

class Personagem{              
    public nome: string             
    protected vida: number
    public mochila: Inventario

    constructor(nomeRecebido: string){
        this.nome = nomeRecebido  
        this.vida = 100
        this.mochila = new Inventario()
      
    }
     
     get lerVida(): number{ 
        return this.vida
    }

    receberDano(dano:number){ 
        this.vida -= dano

        if (this.vida<0){
            this.vida = 0
        }
    }

    aprensentar (){
        console.log (`Olá, meu nome é ${this.nome} e tenho ${this.vida} de vida!`)
    }
    
    atacar(){ 
        console.log(`${this.nome} desfereriu um ataque básico`)

    }

    esquivar(){
        console.log(`${this.nome} tentou rolar para longe do perigo`)
    }
}

//Missão 01____________________________________________________________

class Arqueiro extends Personagem{
    public flechas: number;

    constructor(nomeArqueiro: string){
        super(nomeArqueiro)
        this.flechas = 20
    }

    atacar(){
        if(this.flechas > 0){
            console.log(`${this.nome} disparou uma flecha veloz!`)
            this.flechas -= 1
        } else {
            console.log(`${this.nome} está sem flechas e precisa recarregar`)
        }
    }

}

//Missão 02____________________________________________________________

// let fulano = new Arqueiro(`Fulano`)
// fulano.atacar()

//Missão 04____________________________________________________________

const linha = ()=>{
    return(console.log(`_______________________________________________`))
}
linha()

let legolas = new Arqueiro(`Legolas`)

legolas.atacar()
legolas.atacar()
legolas.atacar()

legolas.esquivar()
legolas.mochila.adicionarItem(`Arco Élfico`)

legolas.mochila.adicionarItem(`Poção de cura`) //Eu que fiz

console.log(legolas.mochila.itens) // com o .itens mostra apenas os itens que tem, sem ele, iria mostrar as "características" da mochila

console.log(`Itens disponiveis na mochila: ${legolas.mochila.itens[1]}`) // com [] mostra um item específico pela posição, sem [] mostra tudo que tem na lista
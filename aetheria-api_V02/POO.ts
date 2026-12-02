function Espaco(): void {
    console.log();
}

enum EstadoJogador { // Medida de segurança
    VIVO = "VIVO",
    MORTO = "MORTO",
    ENVENENADO = "ENVENENADO"
}

class Personagem  // Classe : Personagem
{            
    
    public nome: string  // Atributos : nome e vida           
    protected vida: number
    public estado: EstadoJogador

    constructor(nomeRecebido: string){
        this.nome = nomeRecebido  // This - Usado para referenciar os atributos da classe
        this.vida = 100
        this.estado = EstadoJogador.VIVO
    }
     
    lerVida(): number{ //Fechadadura de vidro que permite APENAS ler a vida, o get
        return this.vida
    }

    receberDano(dano:number){ //Método, um Setter
        this.vida -= dano

        if (this.vida<0){
            this.vida = 0
        }
    }

    aprensentar (){ // Método
        console.log (`Olá, meu nome é ${this.nome} e tenho ${this.vida} de vida!`)
    }
    
    atacar(){ // Metodo
        console.log(`${this.nome} desfereriu um ataque básico`)

    }
}

let heroi = new Personagem(`Arthur`)

heroi.aprensentar()
heroi.lerVida()
heroi.receberDano(400)
heroi.aprensentar()

//_____________________________________________________________________

class Pacao{
    public nome: string
    private cura: number

    constructor(nomeDaPacao: string, valorDeCura:number){
        this.nome = nomeDaPacao
        this.cura = valorDeCura
    }

    get lerCura(): number{
        return this.cura
    }

    set alterarCura(novaCura:number){
        if (novaCura<0) {
            console.log("ERR0! A poção não pode curar com valores negativos")
        } else {
            this.cura = novaCura
        }
    }

    consumir(){
        console.log(`Você bebeu a poção ${this.nome} e curou ${this.cura} HP`)
    }
}


let pocao = new Pacao("Curinha HP +20", 20)
let pocao2 = new Pacao("Cura HP +30", 50)

pocao.consumir()

//__________________________31/08_______________________________________

class Mago extends Personagem{ // A classe Mago é uma sub classe da superclasse Personagem
 
    
    public mana: number

    constructor(nomeMago: string){
        super(nomeMago)
        this.mana = 100
        this.vida = 80
    }

// POLIMORFISMO
    atacar(){
        if (this.mana>=20){
            console.log(`${this.nome} conjurou Bola de Fogo!`)
            this.mana -=20
        } else {
           console.log(`${this.nome} não tem mana o suficiente para conjurar uma Bola de Fogo. \nBateu com o cajado no chão`) 
        }
    }
}

class Guerreiro extends Personagem{
    public Furia:number
    public forcaFisica: number


    constructor(nomeGuerreiro:string, forcaFisica: number){
        super(nomeGuerreiro) // O super faz ligação com a classe pai
        this.forcaFisica = forcaFisica
        this.Furia = 0
        this.vida = 150
    }

    atacar(){
        if (this.Furia < 100){
            console.log(`${this.nome} executou um golpe com sua espada! (+10 Fúria)\ntinnn, tinnnnn`)
        this.Furia += 10
        } else {
            console.log(`${this.nome} executou o Golpe Furiosooooooo! \n tiinnnn . . . pannnn . . . powwww . . . ugh...`)
            this.Furia = 0
        }
        
    }


}

// Chamando a classe Mago
let merlin = new Mago(`Merlin`)
merlin.atacar()
merlin.receberDano(200)

Espaco()
 
// Chamando a classe Guerreiro
let brabos= new Guerreiro(`Brabos`, 2)
brabos.atacar()
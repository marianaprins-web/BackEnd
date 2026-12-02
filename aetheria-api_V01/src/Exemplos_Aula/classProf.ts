class Entidade{
    public nome: string
    protected vida: number

    constructor(nomeRecebido: string){
        this.nome = nomeRecebido
        this.vida = 100
    }

    get lerVida(): number{
        return this.vida
    }

    receberDano(dano:number){
        this.vida -= dano
        if(this.vida < 0){
            this.vida = 0
        }
    }

    apresentar(){
        console.log(`Olá, meu nome é ${this.nome} e tenho ${this.vida} de vida!`)
    }

    atacar(){
        console.log(`${this.nome} desferiu um ataque básico.`)
    }
}


// let heroi = new Entidade(`Arthur`)
// heroi.apresentar()
// heroi.lerVida
// heroi.receberDano(400)
// heroi.apresentar()







class Pocao{
    public nome: string
    private cura: number

    constructor(nomeDaPocao: string, valorDeCura: number){
        this.nome = nomeDaPocao
        this.cura = valorDeCura
    }

    get poderDeCura():number{
        return this.cura
    }

    set alterarPoderDeCura(novoValorDeCura:number){
        if(novoValorDeCura < 0){
            console.log("Erro: A poção não pode curar com valores negativos!!")
        } else {
            this.cura = novoValorDeCura
        }
    }

    consumir(){
        console.log(`Você bebeu a ${this.nome} e curou ${this.cura} HP!`)
    }
}

// let pocao1 = new Pocao("HP +20",20)
// let pocao2 = new Pocao("HP +30",30)



class Mago extends Entidade{
    public mana: number

    constructor(nomeMago: string){
        super(nomeMago)
        this.mana = 100
        this.vida = 80
    }

    atacar(){
        if(this.mana >= 20){
            console.log(`${this.nome} conjurou Bola de Fogo!`)
            this.mana -= 20
        } else {
            console.log(`${this.nome} está sem mana e bateu com o cajado.`)
        }
    }
}

class Guerreiro extends Entidade{
    public furia: number

    constructor(nomeGuerreiro: string){
        super(nomeGuerreiro)
        this.furia = 0
        this.vida = 150
    }

    atacar(){
        if(this.furia < 10 ){
            console.log(`${this.nome} executou um golpe com sua espada! tinnnn, tinnnnnnnnn (+10 Fúria)`)
            this.furia += 10
        } else {
            console.log(`${this.nome} executou o Golpe Furiosoooooo! tiinnnn....pannn...powwww...uhg`)
            this.furia = 0
        }
    }
}

let marlom = new Mago("Marlom")
let felipus = new Guerreiro("Felipus")

marlom.atacar()
felipus.atacar()
felipus.atacar()

marlom.receberDano(200)

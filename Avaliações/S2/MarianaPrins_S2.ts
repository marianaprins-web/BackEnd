class Jogo{
    public titulo: string
    protected preco: number
    protected estoque: number

    constructor(titulo:string, preco:number, estoque: number){
        this.titulo = titulo
        this.preco = preco
        this.estoque = estoque
    }

    vender(quantidade:number):void{
        if (quantidade <= this.estoque){
            this.estoque -= quantidade
            console.log(`Vende de ${quantidade} unidades de ${this.titulo} realizada com sucesso! Novo estoque: ${this.estoque}`)
        }
    }
}

class JogoFisico extends Jogo{
    public plataforma: string

    constructor(titulo:string, preco:number, estoque:number, plataforma:string){
        super(titulo, preco, estoque)
        this.plataforma = plataforma
    }
}

class JogoDigital extends Jogo{
    public tamanhoBG: number

    constructor(titulo:string, preco:number, tamanhoGB:number, estoque: number=0){
        super(titulo,preco, estoque)
        this.tamanhoBG = tamanhoGB
    }

    vender(quantidade: number): void {
        let valor: number = this.preco * quantidade
        console.log(`Venda digital aprovada! A key ativação para ${quantidade} cópias de ${this.titulo} (Total:R$ ${valor} foi enviado para o email)`)
    }
}

const MeuJogoFisico = new JogoFisico("Elden Ring", 250.00, 3, "PS5")
const MeuJogoDigital = new JogoDigital("Cyberpunl 2077", 150.00, 70)

MeuJogoFisico.vender(2)
MeuJogoDigital.vender(2)


let carro = {
    nome: "Porsche 911 GT3",
    potencia: "Entrega 510 cv",
    desempenho: "10.8 segundos",
    apresentacao: function() {
        return `Dados do meu carro favorito \n Ele vai de ${this.desenpenho} \n Ele tem ${this.potencia}`
    }
}

console.log(carro.apresentacao());

// camelCase
// snake_Case
// PascalCase
// Kebab-case

// nome
// idade
// genero
// profissao
// altura

class Pessoa {
    // Criação base da class
    constructor (nomePessoa, idadePessoa, profissaoPessoa) {
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.profissao = profissaoPessoa

    }

    qmSouEu() {
        return  `Oi, eu sou o ${this.nome}, tenho ${this.idade} anos e trabalho com ${this.profissao}`    
    }

    atualizarProfissao(novaProfissao){

        if (novaProfissao == ""){
            console.log("Por favor informe uma profissao valida!");
            return false
        }
        this.profissao = novaProfissao
    }
    meuEndereco(){
        return `O loougradouro é ${this.loougradouro} é o numero ${this.numeroCasa}` 
    }
    atualizarEnderecao(loougradouro, numeroCasa){
        if (loougradouro != "" && numeroCasa >= 0){
            this.loougradouro =  loougradouro
            this.numeroCasa = numeroCasa
        } else {
            console.log("Endereço não cadatrado, por favor revise!");
            
        }
    }

}

let pessoa1 = new Pessoa("Paulo", 23, "Docente TI")
let pessoa2 = new Pessoa ("Guto", 40, "Programador")

pessoa1.atualizarEnderecao("Rua Padre Manoel", 10)

console.log(pessoa1.qmSouEu());
console.log(pessoa1.meuEndereco());


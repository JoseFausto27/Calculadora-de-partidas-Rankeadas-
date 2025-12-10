// Crie uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador,
// depois disso retorne o resultado para uma variável,
//  o saldo de Rankeadas deve ser feito através do calculo (vitórias - derrotas) 

/*function rank(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas
    let nivel = ""

    if (vitorias < 10) {
        nivel = "Ferro"
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze"
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata"
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro"
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante"
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário"
    } else {
        nivel = "Imortal"
    }

    return `O Herói tem de saldo de ${20} está no nível de ${nivel}`
}

// Exemplo de uso
let resultado = rank(10, 5)
console.log(resultado)*/

function rank(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas

    let niveis = [
        { nome: "Ferro", min: 0, max: 9 },
        { nome: "Bronze", min: 11, max: 20 },
        { nome: "Prata", min: 21, max: 50 },
        { nome: "Ouro", min: 51, max: 80 },
        { nome: "Diamante", min: 81, max: 90 },
        { nome: "Lendário", min: 91, max: 100 },
        { nome: "Imortal", min: 101, max: Infinity }
    ]

    let nivel = ""

    for (let i = 0; i < niveis.length; i++) {
        if (vitorias >= niveis[i].min && vitorias <= niveis[i].max) {
            nivel = niveis[i].nome
            break
        }
    }

    return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`
}

// Exemplo
console.log(rank(85, 20))


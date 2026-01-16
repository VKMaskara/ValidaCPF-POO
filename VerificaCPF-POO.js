class ValidaCPF {
    constructor(cpfEnviado) {
        Object.defineProperty(this, 'cpfLimpo', {
            enumerable: true,
            get: function () {
                return cpfEnviado.replace(/\D+/g, '');
            }
        })
    }
    validar() {
        if (typeof this.cpfLimpo === 'undefined' || this.cpfLimpo.length !== 11) return false
        if (this.isSequencia()) return false

        const cpfParcial = this.cpfLimpo.slice(0, -2)
        const primeiroDigito = this.gerarDigito(cpfParcial)
        const segundoDigito = this.gerarDigito(cpfParcial + primeiroDigito)

        const cpfNovo = cpfParcial + primeiroDigito + segundoDigito
        return cpfNovo === this.cpfLimpo;
    }
    gerarDigito(cpfParcial) {
        const cpfArray = Array.from(cpfParcial)

        let regressivo = cpfArray.length + 1
        const total = cpfArray.reduce((acc, val) => {
            acc += (regressivo * Number(val))
            regressivo--
            return acc
        }, 0)

        const digito = 11 - (total % 11);
        return digito > 9 ? '0' : String(digito);
    }
    gerarDigito(cpfParcial) {
        const cpfArray = Array.from(cpfParcial)

        let regressivo = cpfArray.length + 1
        const total = cpfArray.reduce((acc, val) => {
            acc += (regressivo * Number(val))
            regressivo--
            return acc
        }, 0)

        const digito = 11 - (total % 11);
        return digito > 9 ? '0' : String(digito);
    }
    isSequencia = function () {
        const sequencia = this.cpfLimpo[0].repeat(this.cpfLimpo.length);
        return sequencia === this.cpfLimpo;
    }
}

const cpfTeste = new ValidaCPF('176.784.288-04')
console.log(`VALIDAÇÃO DE CPF ATRAVÉS DE POO (Programação Orientada a Objeto)`)
console.log(`CPF: ${cpfTeste.cpfLimpo}`)
console.log(`É Valido? : ${cpfTeste.validar()}`)


// function secaoComentada() {
//     ValidaCPF.prototype.validar = function () {
//         if (typeof this.cpfLimpo === 'undefined' || this.cpfLimpo.length !== 11) return false
//         if (this.isSequencia()) return false

//         const cpfParcial = this.cpfLimpo.slice(0, -2)
//         const primeiroDigito = this.gerarDigito(cpfParcial)
//         const segundoDigito = this.gerarDigito(cpfParcial + primeiroDigito)

//         const cpfNovo = cpfParcial + primeiroDigito + segundoDigito
//         return cpfNovo === this.cpfLimpo;
//     }

//     ValidaCPF.prototype.gerarDigito = function (cpfParcial) {
//         const cpfArray = Array.from(cpfParcial)

//         let regressivo = cpfArray.length + 1
//         const total = cpfArray.reduce((acc, val) => {
//             acc += (regressivo * Number(val))
//             regressivo--
//             return acc
//         }, 0)

//         const digito = 11 - (total % 11);
//         return digito > 9 ? '0' : String(digito);
//     }

//     ValidaCPF.prototype.isSequencia = function () {
//         const sequencia = this.cpfLimpo[0].repeat(this.cpfLimpo.length);
//         return sequencia === this.cpfLimpo;
//     }
// }
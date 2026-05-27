"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Pessoa {
    nome;
    renda;
    constructor(nome, renda) {
        this.nome = nome;
        this.renda = renda;
    }
    dizerOla() {
        return `${this.nome} diz: oi`;
    }
}
class ContaBancaria {
    saldo;
    numeroConta;
    constructor(saldo, numeroConta) {
        this.saldo = saldo;
        this.numeroConta = numeroConta;
    }
    static retornanumeroDoBanco() {
        return 125;
    }
    depositar(valor) {
        this.saldo += valor;
    }
}
class ContaBancariaPessoaFisica extends ContaBancaria {
    constructor(saldo, numeroConta) {
        super(saldo, numeroConta);
    }
    depositar(valor) {
        this.saldo = valor * 2;
    }
}
const contaDoPedro = new ContaBancariaPessoaFisica(0, 123456);
ContaBancaria.retornanumeroDoBanco();
//# sourceMappingURL=oo.js.map
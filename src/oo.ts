class Pessoa {
    nome: string;
    renda: number;

    constructor(nome: string, renda: number) {
        this.nome = nome;
        this.renda = renda;
    }

    dizerOla(): string {
        return `${this.nome} diz: oi`;
    }
}

class ContaBancaria {
    saldo: number;
    numeroConta: number;

    constructor(saldo: number, numeroConta: number) {
        this.saldo = saldo;
        this.numeroConta = numeroConta;
    }

    static retornanumeroDoBanco() {
        return 125;
    }

    depositar(valor: number) {
        this.saldo += valor;
    }
}

class ContaBancariaPessoaFisica extends ContaBancaria {
    constructor(saldo: number, numeroConta: number) {
        super(saldo, numeroConta);
    }

    depositar(valor: number): void {
        this.saldo = valor * 2;
    }
}

const contaDoPedro = new ContaBancariaPessoaFisica(0, 123456);

ContaBancaria.retornanumeroDoBanco();
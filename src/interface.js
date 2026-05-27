"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Conta {
    numeroDaConta;
    saldo = 0;
    constructor(numeroDaConta) {
        this.numeroDaConta = numeroDaConta;
    }
}
class ContaSalario extends Conta {
    depositar(valor) {
        this.saldo += valor;
    }
}
class ContaCorrente extends Conta {
    cnpj;
    telefone;
    taxaTransferencia;
    constructor(numeroDaConta, cnpj, telefone, taxaTransferencia) {
        super(numeroDaConta);
        this.cnpj = cnpj;
        this.telefone = telefone;
        this.taxaTransferencia = taxaTransferencia;
    }
    transferir(valor, destinatario) {
        destinatario.saldo += (valor - this.taxaTransferencia);
        return true;
    }
}
//# sourceMappingURL=interface.js.map
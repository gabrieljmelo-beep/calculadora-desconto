class CalculadoraDeDesconto {
  calcular(valor, vip = false) {

    if (valor < 0) {
      throw new Error("Valor inválido");
    }

    let desconto = 0;

    if (valor >= 100 && valor <= 500) {
      desconto = 0.10;
    }

    if (valor > 500) {
      desconto = 0.20;
    }

    if (vip) {
      desconto += 0.05;
    }

    return valor - (valor * desconto);
  }
}

module.exports = CalculadoraDeDesconto;
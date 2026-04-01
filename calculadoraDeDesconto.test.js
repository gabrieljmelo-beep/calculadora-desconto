const CalculadoraDeDesconto = require("./calculadoraDeDesconto");

describe("CalculadoraDeDesconto", () => {

  test("Sem desconto", () => {
    const calc = new CalculadoraDeDesconto();
    expect(calc.calcular(50)).toBe(50);
  });

  test("Desconto de 10%", () => {
    const calc = new CalculadoraDeDesconto();
    expect(calc.calcular(200)).toBe(180);
  });

  test("Desconto de 20%", () => {
    const calc = new CalculadoraDeDesconto();
    expect(calc.calcular(600)).toBe(480);
  });

  test("Cliente VIP", () => {
    const calc = new CalculadoraDeDesconto();
    expect(calc.calcular(200, true)).toBe(170);
  });

  test("Valor negativo gera erro", () => {
    const calc = new CalculadoraDeDesconto();
    expect(() => calc.calcular(-100)).toThrow();
  });

});
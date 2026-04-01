const CalculadoraDeDesconto = require("./calculadoraDeDesconto");

const calc = new CalculadoraDeDesconto();

let valor1 = calc.calcular(50);
console.log("Valor 50 →", valor1);

let valor2 = calc.calcular(200);
console.log("Valor 200 →", valor2);

let valor3 = calc.calcular(600);
console.log("Valor 600 →", valor3);

let valor4 = calc.calcular(200, true);
console.log("Valor 200 VIP →", valor4);
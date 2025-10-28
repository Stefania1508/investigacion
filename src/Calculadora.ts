
class Calculadora {
  sumar(a: number, b: number): number {
    return a + b;
  }

  restar(a: number, b: number): number {
    return a - b;
  }

  multiplicar(a: number, b: number): number {
    return a * b;
  }

  dividir(a: number, b: number): number {
    if (b === 0) {
      console.log("No se puede dividir entre cero");
      return 0;
    }
    return a / b;
  }
}

const miCalculadora = new Calculadora();


console.log("Suma:", miCalculadora.sumar(5, 3)); 
console.log("Resta:", miCalculadora.restar(10, 4)); 
console.log("Multiplicación:", miCalculadora.multiplicar(2, 6));
console.log("División:", miCalculadora.dividir(9, 3)); 
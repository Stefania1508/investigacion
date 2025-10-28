class Producto {
  public nombre: string;
  public precio: number;
  public cantidad: number;

  constructor(nombre: string, precio: number, cantidad: number) {
    this.nombre = nombre;
    this.precio = precio;
    this.cantidad = cantidad;
  }
}

class Inventario {
  private productos: Producto[] = [];

  agregarProducto(producto: Producto) {
    this.productos.push(producto);
  }

  mostrarInventario() {
    this.productos.forEach(p => {
      console.log(`Producto: ${p.nombre}, Precio: ${p.precio}, Cantidad: ${p.cantidad}`);
    });
  }

  calcularValorTotal(): number {
    let total = 0;
    this.productos.forEach(p => {
      total += p.precio * p.cantidad;
    });
    return total;
  }
}

const p1 = new Producto("Café", 10, 3);
const p2 = new Producto("Azúcar", 5, 2);


const inventario = new Inventario();
inventario.agregarProducto(p1);
inventario.agregarProducto(p2);

inventario.mostrarInventario();

console.log("Valor total:", inventario.calcularValorTotal());
interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  activo: boolean;
}

class GestorUsuarios {
  private usuarios: Usuario[] = [];

  agregarUsuario(usuario: Usuario) {
    this.usuarios.push(usuario);
  }

  desactivarUsuario(id: number) {
    const usuario = this.usuarios.find(u => u.id === id);
    if (usuario) {
      usuario.activo = false;
      console.log(`Usuario ${usuario.nombre} desactivado`);
    } else {
      console.log(`No se encontró usuario con id ${id}`);
    }
  }

  listarActivos() {
    return this.usuarios.filter(u => u.activo);
  }
}

const gestor = new GestorUsuarios();
gestor.agregarUsuario({ id: 1, nombre: "Ana", correo: "ana@mail.com", activo: true });
gestor.agregarUsuario({ id: 2, nombre: "Luis", correo: "luis@mail.com", activo: true });


gestor.desactivarUsuario(2);

console.log("Usuarios activos:", gestor.listarActivos());
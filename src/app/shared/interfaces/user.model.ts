export interface User {
  id: string;
  nombre: string;
  apellido: string;
  correo: string;
  estado: 'Activo' | 'Inactivo';
  rol: 'Administrador' | 'Miembro';
}

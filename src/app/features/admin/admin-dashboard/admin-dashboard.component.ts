import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiButtonComponent } from '../../../shared/components/ui-button/ui-button.component';

interface UserAdminView {
  id: number;
  nombre: string;
  correo: string;
  entidad: string;
  rol: 'Administrador' | 'Miembro';
  estado: 'Activo' | 'Inactivo';
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, UiButtonComponent],
  templateUrl: './admin-dashboard.component.html',
})
export class AdminDashboardComponent {
  usuarios: UserAdminView[] = [
    {
      id: 358070,
      nombre: 'López Carrizales Benjamín',
      correo: 'benjamin@uaslp.mx',
      entidad: 'UASLP - Facultad de Ingeniería',
      rol: 'Administrador',
      estado: 'Activo',
    },
    {
      id: 358071,
      nombre: 'Juan Pérez',
      correo: 'juan.perez@gmail.com',
      entidad: 'Club de Robótica SLP',
      rol: 'Miembro',
      estado: 'Activo',
    },
  ];

  categorias = ['Mini Sumo', 'Seguidor de Línea', 'Laberinto'];

  toggleUserStatus(id: number) {
    const user = this.usuarios.find((u) => u.id === id);
    if (user) {
      user.estado = user.estado === 'Activo' ? 'Inactivo' : 'Activo';
      console.log(`Estado del usuario ${id} actualizado a: ${user.estado}`);
    }
  }
}

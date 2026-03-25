import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  estaLogueado = false;
  rolUsuario: 'Administrador' | 'Miembro' | 'Espectador' = 'Espectador';

  menuMovilAbierto = false;

  alternarMenu() {
    this.menuMovilAbierto = !this.menuMovilAbierto;
  }

  cerrarSesion() {
    this.estaLogueado = false;
    this.rolUsuario = 'Espectador';
  }
}


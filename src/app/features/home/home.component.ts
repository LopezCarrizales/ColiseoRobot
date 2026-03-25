import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, UiButtonComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  categorias = [
    {
      nombre: 'Mini Sumo',
      icono: 'assets/image-not-found.svg',
      color: 'bg-red-500',
      desc: 'Combates de robots de 10x10cm donde la fuerza y estrategia lo son todo.',
    },
    {
      nombre: 'Seguidor de Línea',
      icono: 'assets/image-not-found.svg',
      color: 'bg-blue-500',
      desc: 'Velocidad pura siguiendo circuitos complejos con máxima precisión.',
    },
    {
      nombre: 'Laberinto',
      icono: 'assets/image-not-found.svg',
      color: 'bg-purple-500',
      desc: 'Algoritmos de resolución para encontrar la salida en el menor tiempo posible.',
    },
  ];
}

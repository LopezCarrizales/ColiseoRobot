import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RobotCardComponent } from '../../../shared/components/robot-card/robot-card.component';
import { UiButtonComponent } from '../../../shared/components/ui-button/ui-button.component';

interface InscriptionRequest {
  id: string;
  usuario: string;
  torneo: string;
  robot: any;
  estado: 'Pendiente' | 'Aceptado' | 'Rechazado';
  fechaSolicitud: Date;
}

@Component({
  selector: 'app-homologation-list',
  standalone: true,
  imports: [CommonModule, RobotCardComponent, UiButtonComponent],
  templateUrl: './homologation-list.component.html',
})
export class HomologationListComponent {
  solicitudes: InscriptionRequest[] = [
    {
      id: 'INS-001',
      usuario: 'Benjamin López',
      torneo: 'Mini Sumo Invierno 2026',
      estado: 'Pendiente',
      fechaSolicitud: new Date(),
      robot: {
        id: 'R-101',
        nombre: 'Iron-Sumo',
        categoria: 'Mini Sumo',
        peso: 480,
        microcontrolador: 'Arduino Nano',
        dimensiones: { alto: 9.5, largo: 10, ancho: 10 },
        material: 'Acero Inoxidable',
        imagenUrl: 'assets/image-not-found.svg',
        concursosParticipados: 1,
      },
    },
  ];

  updateStatus(id: string, newStatus: 'Aceptado' | 'Rechazado') {
    const solicitud = this.solicitudes.find((s) => s.id === id);
    if (solicitud) {
      solicitud.estado = newStatus;
      console.log(`Solicitud ${id} actualizada a: ${newStatus}`);
    }
  }
}

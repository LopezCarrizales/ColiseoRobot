import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UiButtonComponent } from '../../../shared/components/ui-button/ui-button.component';
import { Robot } from '../../../shared/interfaces/robot.interface';
import { Tournament } from '../../../shared/interfaces/tournament.interface';

@Component({
  selector: 'app-tournament-inscription',
  standalone: true,
  imports: [CommonModule, RouterModule, UiButtonComponent],
  templateUrl: './tournament-inscription.component.html',
})
export class TournamentInscriptionComponent implements OnInit {
  torneoSeleccionado: Tournament = {
    id: 'T-001',
    nombre: 'Macro Torneo Mini Sumo 2026',
    categoria: 'Mini Sumo',
    fechaPublicacion: new Date(),
    fechaCierreInscripcion: new Date(),
    ubicacion: { municipio: 'San Luis Potosí', estado: 'SLP', pais: 'México' },
    instalaciones: 'Centro de Emprendizaje UASLP',
    modalidad: 'Individual',
    inscritos: 10,
    cupoMaximo: 20,
  };

  misRobots: Robot[] = [
    {
      id: 'R-01',
      nombre: 'Destructor-X',
      categoria: 'Mini Sumo',
      peso: 490,
      microcontrolador: 'Arduino',
      dimensiones: { alto: 10, largo: 10, ancho: 10 },
      material: 'Acero',
      fechaRegistro: new Date(),
      concursosParticipados: 3,
      imagenUrl: 'assets/image-not-found.svg',
    },
    {
      id: 'R-02',
      nombre: 'Veloz-Z',
      categoria: 'Seguidor de Línea',
      peso: 250,
      microcontrolador: 'ESP32',
      dimensiones: { alto: 5, largo: 15, ancho: 10 },
      material: 'Fibra de carbono',
      fechaRegistro: new Date(),
      concursosParticipados: 1,
      imagenUrl: 'assets/image-not-found.svg',
    },
  ];

  robotSeleccionadoId: string | null = null;
  enviando = false;

  ngOnInit() {
  }

  seleccionarRobot(id: string) {
    this.robotSeleccionadoId = id;
  }

  esApto(robot: Robot): boolean {
    return robot.categoria === this.torneoSeleccionado.categoria;
  }

  confirmarInscripcion() {
    if (!this.robotSeleccionadoId) return;

    this.enviando = true;
    console.log(
      `Inscribiendo robot ${this.robotSeleccionadoId} en torneo ${this.torneoSeleccionado.id}`,
    );

    setTimeout(() => {
      this.enviando = false;
    }, 1500);
  }
}

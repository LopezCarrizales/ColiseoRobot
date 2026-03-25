import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TournamentCardComponent } from '../../../shared/components/tournament-card/tournament-card.component';
import { Tournament } from '../../../shared/interfaces/tournament.model';

@Component({
  selector: 'app-tournament-list',
  standalone: true,
  imports: [CommonModule, TournamentCardComponent],
  templateUrl: './tournament-list.component.html',
})
export class TournamentListComponent {
  pestanaActiva: string = 'proximos';

  readonly torneos: Tournament[] = [
    {
      id: 'T-2026-001',
      nombre: 'Torneo Universitario Mini Sumo',
      categoria: 'Mini Sumo',
      reglas: 'Normativa estándar de 10x10cm y 500g máximo.',
      fecha: new Date('2026-04-15'),
      fechaPublicacion: new Date('2026-03-01'),
      fechaCierreInscripcion: new Date('2026-04-10'),
      organizadorId: 'UASLP-ING',
      modalidad: 'Individual',
      premiacion: 'Kit de desarrollo embebido y trofeo.',
      ubicacion: { municipio: 'San Luis Potosí', estado: 'SLP', pais: 'México' },
      instalaciones: 'Centro de Emprendizaje UASLP',
      inscritos: 12,
      cupoMaximo: 20,
    },
    {
      id: 'T-2026-002',
      nombre: 'Reto Seguidor de Línea Computación',
      categoria: 'Seguidor de Línea',
      reglas: 'Circuito de alta velocidad, ancho de línea de 2cm.',
      fecha: new Date('2026-05-10'),
      fechaPublicacion: new Date('2026-03-15'),
      fechaCierreInscripcion: new Date('2026-05-01'),
      organizadorId: 'ACC-UASLP',
      modalidad: 'Equipo',
      premiacion: 'Beca para certificación técnica.',
      ubicacion: { municipio: 'San Luis Potosí', estado: 'SLP', pais: 'México' },
      instalaciones: 'Gimnasio Universitario',
      inscritos: 8,
      cupoMaximo: 16,
    },
    {
      id: 'T-2026-003',
      nombre: 'Competencia Laberinto Interfacultades',
      categoria: 'Laberinto',
      reglas: 'Resolución de laberinto clásico de 16x16 celdas.',
      fecha: new Date('2026-05-22'),
      fechaPublicacion: new Date('2026-03-20'),
      fechaCierreInscripcion: new Date('2026-05-15'),
      organizadorId: 'UNILAB',
      modalidad: 'Individual',
      premiacion: 'Premio económico y kit de sensores.',
      ubicacion: { municipio: 'Soledad de G.S.', estado: 'SLP', pais: 'México' },
      instalaciones: 'Auditorio de Ingeniería',
      inscritos: 5,
      cupoMaximo: 10,
    },
    {
      id: 'T-2026-004',
      nombre: 'Abierto Regional Mini Sumo Bajío',
      categoria: 'Mini Sumo',
      reglas: 'Combate a 3 rounds, sistema de doble eliminación.',
      fecha: new Date('2026-06-05'),
      fechaPublicacion: new Date('2026-04-01'),
      fechaCierreInscripcion: new Date('2026-05-25'),
      organizadorId: 'ENTIDAD-EXT',
      modalidad: 'Equipo',
      premiacion: 'Pase directo a nacional.',
      ubicacion: { municipio: 'León', estado: 'Guanajuato', pais: 'México' },
      instalaciones: 'Poliforum León',
      inscritos: 15,
      cupoMaximo: 32,
    },
    {
      id: 'T-2026-005',
      nombre: 'Encuentro Tecnológico de Seguidores',
      categoria: 'Seguidor de Línea',
      reglas: 'Velocidad pura en pista con turbina permitida.',
      fecha: new Date('2026-06-20'),
      fechaPublicacion: new Date('2026-04-10'),
      fechaCierreInscripcion: new Date('2026-06-10'),
      organizadorId: 'UASLP-ROB',
      modalidad: 'Individual',
      premiacion: 'Componentes de alta gama.',
      ubicacion: { municipio: 'San Luis Potosí', estado: 'SLP', pais: 'México' },
      instalaciones: 'Sala de Usos Múltiples',
      inscritos: 10,
      cupoMaximo: 15,
    },
  ];

  cambiarPestana(nuevaPestana: string) {
    this.pestanaActiva = nuevaPestana;
  }
}

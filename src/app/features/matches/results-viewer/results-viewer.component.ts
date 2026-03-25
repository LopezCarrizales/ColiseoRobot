import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ResultadoTorneo {
  id: string;
  nombre: string;
  organizacion: string;
  lugar: string;
  instalaciones: string;
  categoria: 'Mini Sumo' | 'Seguidor de Línea' | 'Laberinto';
  modalidad: string;
  fecha: string;
  ganador: string;
  puntajeGanador: string;
  finalista?: string;
  puntajeFinalista?: string;
}

@Component({
  selector: 'app-results-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results-viewer.component.html',
  styleUrls: ['./results-viewer.component.css'],
})
export class ResultsViewerComponent {
  readonly resultados: ResultadoTorneo[] = [
    {
      id: 'TR-001',
      nombre: 'Torneo Invernal de Robótica 2026',
      organizacion: 'Facultad de Ingeniería UASLP',
      lugar: 'San Luis Potosí, SLP',
      instalaciones: 'Centro de Emprendizaje',
      categoria: 'Mini Sumo',
      modalidad: 'Individual',
      fecha: '2026-02-15',
      ganador: 'Alpha-Bot',
      puntajeGanador: '3',
      finalista: 'Delta-Mech',
      puntajeFinalista: '1',
    },
    {
      id: 'TR-002',
      nombre: 'Gran Premio de Velocidad',
      organizacion: 'Área de Ciencias de la Computación',
      lugar: 'San Luis Potosí, SLP',
      instalaciones: 'Gimnasio Universitario',
      categoria: 'Seguidor de Línea',
      modalidad: 'Parejas',
      fecha: '2026-03-01',
      ganador: 'Flash-Runner',
      puntajeGanador: '10.45s',
      finalista: 'Sonic-Line',
      puntajeFinalista: '11.20s',
    },
    {
      id: 'TR-003',
      nombre: 'Competencia Interfacultades',
      organizacion: 'UNILAB',
      lugar: 'Soledad de G.S., SLP',
      instalaciones: 'Auditorio de Ingeniería',
      categoria: 'Laberinto',
      modalidad: 'Individual',
      fecha: '2026-03-10',
      ganador: 'Maze-Master',
      puntajeGanador: '45.12s',
      finalista: 'Path-Finder',
      puntajeFinalista: '58.30s',
    },
    {
      id: 'TR-004',
      nombre: 'Copa Regional de Mini Sumo',
      organizacion: 'Entidad Académica Externa',
      lugar: 'León, Guanajuato',
      instalaciones: 'Poliforum León',
      categoria: 'Mini Sumo',
      modalidad: 'Equipos',
      fecha: '2026-03-15',
      ganador: 'Tank-Destroyer',
      puntajeGanador: '2',
      finalista: 'Steel-Wall',
      puntajeFinalista: '0',
    },
    {
      id: 'TR-005',
      nombre: 'Reto Tecnológico 2026',
      organizacion: 'UASLP - Robótica',
      lugar: 'San Luis Potosí, SLP',
      instalaciones: 'Sala de Usos Múltiples',
      categoria: 'Seguidor de Línea',
      modalidad: 'Individual',
      fecha: '2026-03-20',
      ganador: 'Lightning-Strike',
      puntajeGanador: '09.98s',
      finalista: 'Bolt-Robot',
      puntajeFinalista: '10.05s',
    },
  ];
}

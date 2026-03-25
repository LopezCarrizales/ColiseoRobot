export interface Match {
  id: string;
  torneoId: string;
  categoria: 'Mini Sumo' | 'Seguidor de Línea' | 'Laberinto';
  fase: 'Eliminatorias' | 'Cuartos' | 'Semifinal' | 'Final';
  robotA: { nombre: string; resultado: number };
  robotB?: { nombre: string; resultado: number };
  ganadorId?: string;
  estado: 'En curso' | 'Finalizado' | 'Programado';
  fecha: Date;
}

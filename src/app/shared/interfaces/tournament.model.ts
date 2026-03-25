export interface Tournament {
  id: string;
  nombre: string;
  categoria: 'Mini Sumo' | 'Seguidor de Línea' | 'Laberinto';
  reglas: string;
  fecha: Date;
  fechaPublicacion: Date;
  fechaCierreInscripcion: Date;
  organizadorId: string;
  modalidad: 'Individual' | 'Pareja' | 'Equipo';
  premiacion: string;
  ubicacion: {
    municipio: string;
    estado: string;
    pais: string;
  };
  instalaciones: string;
  inscritos: number;
  cupoMaximo: number;
}

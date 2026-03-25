export interface RobotDimensions {
  alto: number;
  largo: number;
  ancho: number;
}

export interface Robot {
  id: string;
  nombre: string;
  imagenUrl: string;
  categoria: 'Mini Sumo' | 'Seguidor de Línea' | 'Laberinto';
  peso: number;
  microcontrolador: string;
  dimensiones: RobotDimensions;
  material: string;
  fechaRegistro: Date;
  concursosParticipados: number;
}

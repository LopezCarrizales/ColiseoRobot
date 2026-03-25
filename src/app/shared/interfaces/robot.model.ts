export interface RobotSpecs {
  peso: number;
  dimensiones: {
    largo: number;
    ancho: number;
    alto: number;
  };
  microcontrolador: string;
  material: string;
}

export interface Robot {
  id: string;
  nombre: string;
  propietarioId: string;
  categoria: 'Mini Sumo' | 'Seguidor de Línea' | 'Laberinto';
  especificacionesTecnicas: RobotSpecs;
}

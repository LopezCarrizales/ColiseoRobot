export interface Tournament {
    id: string;
    nombre: string;
    categoria: 'Mini Sumo' | 'Seguidor de Línea' | 'Laberinto';
    fechaPublicacion: Date;
    fechaCierreInscripcion: Date;
    ubicacion: {
        municipio: string;
        estado: string;
        pais: string;
    };
    instalaciones: string;
    modalidad: 'Individual' | 'Pareja' | 'Equipo';
    inscritos: number;
    cupoMaximo: number;
}

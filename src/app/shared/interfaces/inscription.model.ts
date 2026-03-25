export interface Inscription {
  id: string;
  robotId: string;
  usuarioId: string;
  torneoId: string;
  estadoAceptacion: 'Pendiente' | 'Aceptado' | 'Rechazado';
}

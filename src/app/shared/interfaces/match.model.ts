export interface Match {
  id: string;
  torneoId: string;
  fase: string;
  robotAId: string;
  robotBId?: string;
  resultados: {
    robotA: number;
    robotB?: number;
  };
  fecha: Date;
}

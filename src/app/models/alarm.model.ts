export interface Alarm {
  id: number;
  name: string;
  time: string;        // formato HH:mm
  startDate?: Date;     // fecha de inicio
  endDate?: Date;       // fecha de fin
  days: string;        // descripción de días (ej. "Lun-Mar-Mié")
  dose: string;        // dosis como string para flexibilidad
  presentation: string; // presentación: tableta, cápsula, líquido...
  interval?: string;    // intervalo entre tomas
  permanent?: boolean;  // si la alarma no tiene fecha de fin
  photoUrl?: string;    // ruta de la foto asociada
}
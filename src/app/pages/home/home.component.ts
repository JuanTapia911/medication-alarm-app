import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Alarm } from '../../models/alarm.model';
import { AlarmService } from '../../services/alarm.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  alarms: Alarm[] = [];
  filteredAlarms: Alarm[] = [];
  searchTerm: string = '';

  // Datos de ejemplo para mostrar la interfaz
  mockAlarms: Alarm[] = [
    {
      id: 1,
      name: 'Acetaminofen',
      time: '08:00',
      days: 'Todos los días',
      dose: '1 tableta',
      presentation: 'tableta',
      interval: 'cada 8 horas',
      permanent: true,
      photoUrl: 'assets/images/acetaminofen.jpg'
    },
    {
      id: 2,
      name: 'Aspirina',
      time: '12:00',
      days: 'Todos los días',
      dose: '2 tabletas',
      presentation: 'tableta',
      interval: 'cada 12 horas',
      permanent: true,
      photoUrl: 'assets/images/aspirina.jpg'
    },
    {
      id: 3,
      name: 'Loratadina',
      time: '20:00',
      days: 'Todos los días',
      dose: '1 tableta',
      presentation: 'tableta',
      interval: 'cada 8 horas',
      permanent: false,
      photoUrl: 'assets/images/loratadina.jpg'
    }
  ];

  // Estado activo de cada alarma
  alarmStates: { [key: number]: boolean } = {
    1: true,
    2: true,
    3: false
  };

  constructor(private alarmService: AlarmService, private router: Router) {}

  ngOnInit(): void {
    // Usar datos de ejemplo por ahora
    this.alarms = this.mockAlarms;
    this.filteredAlarms = [...this.alarms];
  }

  filterAlarms(): void {
    if (!this.searchTerm) {
      this.filteredAlarms = [...this.alarms];
    } else {
      this.filteredAlarms = this.alarms.filter(alarm =>
        alarm.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  getMedicationImage(name: string): string {
    // Usar placeholder hasta que subas las imágenes reales
    const imageMap: { [key: string]: string } = {
      'Acetaminofen': 'https://via.placeholder.com/60x60/e0e0e0/666666?text=ACE',
      'Aspirina': 'https://via.placeholder.com/60x60/e0e0e0/666666?text=ASP',
      'Loratadina': 'https://via.placeholder.com/60x60/e0e0e0/666666?text=LOR'
    };
    
    return imageMap[name] || 'https://via.placeholder.com/60x60/e0e0e0/666666?text=MED';
  }

  getMedicationDosage(alarm: Alarm): string {
    return `${alarm.dose} ${alarm.interval}`;
  }

  isAlarmActive(alarm: Alarm): boolean {
    return this.alarmStates[alarm.id] || false;
  }

  toggleAlarm(alarm: Alarm): void {
    this.alarmStates[alarm.id] = !this.alarmStates[alarm.id];
    // Aquí actualizarías el servicio
    // this.alarmService.updateAlarm(alarm);
  }

  onEdit(alarm: Alarm): void {
    this.router.navigate([`/alarmas/${alarm.id}/editar`]);
  }

  onDelete(alarm: Alarm): void {
    if (confirm('¿Deseas eliminar esta alarma?')) {
      this.alarms = this.alarms.filter(a => a.id !== alarm.id);
      this.filterAlarms();
    }
  }
}
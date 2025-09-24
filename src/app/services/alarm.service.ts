import { Injectable } from '@angular/core';
import { Alarm } from '../models/alarm.model';

@Injectable({ providedIn: 'root' })
export class AlarmService {
  // Static dataset to emulate persisted alarms
  private alarms: Alarm[] = [
    {
      id: 1,
      name: 'Medicamento A',
      time: '08:00',
      startDate: new Date(),
      endDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000),
      days: 'Lun-Mar-Mié',
      dose: '1',
      presentation: 'Tableta',
      interval: '8h',
      permanent: false
    },
    {
      id: 2,
      name: 'Medicamento B',
      time: '14:30',
      startDate: new Date(),
      days: 'Todos los días',
      dose: '2',
      presentation: 'Cápsula',
      interval: '12h',
      permanent: true
    }
  ];

  getAlarms(): Alarm[] {
    return [...this.alarms];
  }

  getAlarm(id: number): Alarm | undefined {
    return this.alarms.find((alarm) => alarm.id === id);
  }

  addAlarm(alarm: Alarm): void {
    alarm.id = this.alarms.length ? Math.max(...this.alarms.map(a => a.id)) + 1 : 1;
    this.alarms.push(alarm);
  }

  updateAlarm(id: number, updated: Alarm): void {
    const index = this.alarms.findIndex((a) => a.id === id);
    if (index !== -1) {
      this.alarms[index] = { ...updated, id };
    }
  }

  deleteAlarm(id: number): void {
    this.alarms = this.alarms.filter((alarm) => alarm.id !== id);
  }
}
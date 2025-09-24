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

  constructor(private alarmService: AlarmService, private router: Router) {}

  ngOnInit(): void {
    this.alarms = this.alarmService.getAlarms();
  }

  onEdit(alarm: Alarm): void {
    this.router.navigate([`/alarmas/${alarm.id}/editar`]);
  }

  onDelete(alarm: Alarm): void {
    if (confirm('¿Deseas eliminar esta alarma?')) {
      this.alarmService.deleteAlarm(alarm.id);
      this.alarms = this.alarmService.getAlarms();
    }
  }
}
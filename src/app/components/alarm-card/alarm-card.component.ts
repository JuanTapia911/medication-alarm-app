import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Alarm } from '../../models/alarm.model';

@Component({
  selector: 'app-alarm-card',
  templateUrl: './alarm-card.component.html',
  styleUrls: ['./alarm-card.component.css'],
})
export class AlarmCardComponent {
  @Input() alarm!: Alarm;
  @Output() edit = new EventEmitter<Alarm>();
  @Output() delete = new EventEmitter<Alarm>();

  onEdit() {
    this.edit.emit(this.alarm);
  }

  onDelete() {
    this.delete.emit(this.alarm);
  }
}
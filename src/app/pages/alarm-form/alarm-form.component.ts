import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AlarmService } from '../../services/alarm.service';
import { Alarm } from '../../models/alarm.model';

@Component({
  selector: 'app-alarm-form',
  templateUrl: './alarm-form.component.html',
  styleUrls: ['./alarm-form.component.css'],
})
export class AlarmFormComponent implements OnInit {
  form!: FormGroup;
  editing = false;
  alarmId?: number;

  presentations = [
    { value: 'Tableta', label: 'Tableta' },
    { value: 'Cápsula', label: 'Cápsula' },
    { value: 'Jarabe', label: 'Jarabe' },
    { value: 'Inyección', label: 'Inyección' },
  ];

  constructor(
    private fb: FormBuilder,
    private alarmService: AlarmService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      time: ['', Validators.required],
      startDate: [null],
      endDate: [null],
      days: ['', Validators.required],
      dose: ['', Validators.required],
      presentation: ['', Validators.required],
      interval: [''],
      permanent: [false],
      photoUrl: [''],
    });

    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.editing = true;
        this.alarmId = +idParam;
        const alarm = this.alarmService.getAlarm(this.alarmId);
        if (alarm) {
          this.form.patchValue({
            name: alarm.name,
            time: alarm.time,
            startDate: alarm.startDate,
            endDate: alarm.endDate,
            days: alarm.days,
            dose: alarm.dose,
            presentation: alarm.presentation,
            interval: alarm.interval,
            permanent: alarm.permanent,
            photoUrl: alarm.photoUrl,
          });
        }
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }
    const alarm: Alarm = {
      id: this.alarmId || 0,
      name: this.form.value.name,
      time: this.form.value.time,
      startDate: this.form.value.startDate,
      endDate: this.form.value.permanent ? undefined : this.form.value.endDate,
      days: this.form.value.days,
      dose: this.form.value.dose,
      presentation: this.form.value.presentation,
      interval: this.form.value.interval,
      permanent: this.form.value.permanent,
      photoUrl: this.form.value.photoUrl,
    };
    if (this.editing && this.alarmId) {
      this.alarmService.updateAlarm(this.alarmId, alarm);
    } else {
      this.alarmService.addAlarm(alarm);
    }
    // Redirige a confirmación con mensaje
    this.router.navigate(['/confirmacion'], {
      queryParams: {
        mensaje: this.editing ? 'Alarma actualizada exitosamente' : 'Alarma creada exitosamente',
      },
    });
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }

  onPhotoSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.form.patchValue({ photoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  }
}
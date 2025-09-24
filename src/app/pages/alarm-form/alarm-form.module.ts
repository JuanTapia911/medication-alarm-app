import { NgModule } from '@angular/core';
import { AlarmFormRoutingModule } from './alarm-form-routing.module';
import { AlarmFormComponent } from './alarm-form.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [AlarmFormComponent],
  imports: [SharedModule, AlarmFormRoutingModule],
})
export class AlarmFormModule {}
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlarmFormComponent } from './alarm-form.component';

const routes: Routes = [
  { path: '', component: AlarmFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AlarmFormRoutingModule {}
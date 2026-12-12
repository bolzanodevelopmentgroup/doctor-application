import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { PatientsComponent } from '../patients/patients.component';
import { AppointmentsComponent } from '../appointments/appointments.component';
import { MedicalHistoryComponent } from '../medical-history/medical-history.component';
@NgModule({
  imports: [
    CommonModule,
     RouterModule.forChild([
            {path : 'allpatient', component : PatientsComponent},
            {path : 'appointments', component : AppointmentsComponent}, 
            {path : 'history', component : MedicalHistoryComponent}
          ])
  ],
  declarations: [PatientsComponent, AppointmentsComponent, MedicalHistoryComponent]
})
export class ReportRouteModule { }

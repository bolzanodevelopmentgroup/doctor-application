import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from '@angular/router';
import { AuthorizeUserService } from '../../component/shared/authorize-user.service';
import { NotAuthorizedComponent } from '../../component/not-authorized/not-authorized.component';
import { DashboardComponent } from '../../component/dashboard/dashboard.component';

const routes: Routes = [
  {path : '', redirectTo : 'dashboard'},
  {path : 'dashboard', component : DashboardComponent},
  {path : 'notauthorized', component : NotAuthorizedComponent},
  {path : 'appointment', loadChildren:'../appointment/appointment-route/appointment.module#AppointmentModule' , data : {allowedModule : 'APPOINTMENT'} ,canActivate:[AuthorizeUserService]},
  {path : 'user', loadChildren:'../user/user-module/user.module#UserModule' , data : {allowedModule : 'USER'} ,canActivate:[AuthorizeUserService]},
  {path : 'patient', loadChildren:'../patient/patient-module/patient.module#PatientModule' , data : {allowedModule : 'PATIENT'} ,canActivate:[AuthorizeUserService]},
  {path : 'master', loadChildren:'../master/master.module#MasterModule' , data : {allowedModule : 'MASTER'} ,canActivate:[AuthorizeUserService]},
  {path : 'report', loadChildren:'../report/report.module#ReportModule' , data : {allowedModule : 'REPORT'} ,canActivate:[AuthorizeUserService]}
];

@NgModule({
  imports: [RouterModule.forChild(routes),CommonModule],
  providers:[AuthorizeUserService],
  exports: [RouterModule],
  declarations: [NotAuthorizedComponent, DashboardComponent] 
})
export class MainRoutingModule { };

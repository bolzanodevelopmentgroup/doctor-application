import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from '@angular/router';
import { AuthorizeUserService } from '../../component/shared/authorize-user.service';
import { NotAuthorizedComponent } from '../../component/not-authorized/not-authorized.component';
import { DashboardComponent } from '../../component/dashboard/dashboard.component';

const routes: Routes = [
  {path : '', redirectTo : 'dashboard', pathMatch : 'full'},
  {path : 'dashboard', component : DashboardComponent},
  {path : 'notauthorized', component : NotAuthorizedComponent},
  {path : 'appointment', loadChildren: () => import('../appointment/appointment-route/appointment.module').then(module => module.AppointmentModule), data : {allowedModule : 'APPOINTMENT'} ,canActivate:[AuthorizeUserService]},
  {path : 'user', loadChildren: () => import('../user/user-module/user.module').then(module => module.UserModule), data : {allowedModule : 'USER'} ,canActivate:[AuthorizeUserService]},
  {path : 'patient', loadChildren: () => import('../patient/patient-module/patient.module').then(module => module.PatientModule), data : {allowedModule : 'PATIENT'} ,canActivate:[AuthorizeUserService]},
  {path : 'master', loadChildren: () => import('../master/master.module').then(module => module.MasterModule), data : {allowedModule : 'MASTER'} ,canActivate:[AuthorizeUserService]},
  {path : 'report', loadChildren: () => import('../report/report.module').then(module => module.ReportModule), data : {allowedModule : 'REPORT'} ,canActivate:[AuthorizeUserService]}
];

@NgModule({
  imports: [RouterModule.forChild(routes),CommonModule],
  providers:[AuthorizeUserService],
  exports: [RouterModule],
  declarations: [NotAuthorizedComponent, DashboardComponent] 
})
export class MainRoutingModule { };

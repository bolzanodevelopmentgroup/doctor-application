import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SharedService } from '../../component/shared/shared.service';
import { User } from '../../section/user/model/user';
import { UserDetail } from '../../section/user/model/user-detail';
import { Patient } from '../../section/patient/model/patient';
import { PatientService } from '../../section/patient/service/patient-service.service';
import { UserService } from '../../section/user/service/user.service';
import { Appointment, Schedule } from '../../section/appointment/model/appointment';
import { AppointmentService } from '../../section/appointment/service/appointment.service';
import { DialogAction, ActionMessage } from '../../shared/enum/dialog-action.enum';
import { Router } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  usrData : User ;
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  appointments : Appointment[];
  selectedAppObject : Appointment;
  isSuccessMessage : boolean = false;
  isErrorMessage : boolean = false;
  apploading : boolean = false;
  Users : User[];
  selectedObject : User;
  patientsData: Patient[];
  patientData: Patient;
  isAdd : boolean = true;
  userClinic= null;
  appDate: any;
  id: number;
  private sub: any;
 
  constructor(private _sharedService: SharedService, private _usrService : UserService,private _appService : AppointmentService, private _ptSrv : PatientService, private router: Router) {  }

  ngOnInit() {
    //if(sessionStorage.getItem("data") == undefined) {
       // this.getPatients();
    //} else {
      this.router.navigate(['main/appointment/viewappointment']);
    //}
    var dData = new Date();
    let m = dData.getMonth() + 1;
    var mon = m.toString();
    if(m<10) {
      mon = '0' + mon;
    }
    let d = dData.getDate();
    var cDate = d.toString();
    if(d<10) {
      cDate = '0' + cDate;
    }

    let startDate = dData.getFullYear() + '-' + mon + '-' + cDate;
    dData.setDate(dData.getDate() + 7);
    m = dData.getMonth() + 1;
    mon = m.toString();
    if(m<10) {
      mon = '0' + mon;
    }
    d = dData.getDate();
    cDate = d.toString();
    if(d<10) {
      cDate = '0' + cDate;
    }
    let endDate = dData.getFullYear() + '-' + mon + '-' + cDate;
 
   // this.getAppointmentForDay(startDate);
  }
  ngAfterViewChecked() {
    this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
    this._sharedService.emitChange(true);
  }
  getAppointmentForDay(date:string) : void {
    this.apploading = true;
     this._appService.getUpcoming7Days(date).subscribe(data=>{
       this.appointments = data;
       this.patientsData = [];
       var ptData : any [] = [];
       /*for(let i=0; i<this.appointments.length; i++) {
          if(ptData.indexOf(this.appointments[i].AppointmentPatientName)==-1) {
            this.patientData = new Patient(this.appointments[i].AppointmentPatientId,this.appointments[i].AppointmentPatientName.split(' ')[0],this.appointments[i].AppointmentPatientName.split(' ')[1],'','',null,'','','','','',this.appointments[i].AppointmentPatientContactNo,null,'',null,this.appointments[i].AppointmentPatientMail,'','','',null,null,'');
            ptData.push(this.appointments[i].AppointmentPatientName);
            this.patientsData.push(this.patientData);

          }
       }*/
       this.apploading = false;
     },error=>{

     });
  }
  getPatients() : void {
    this.loading = true;
    this._ptSrv.getPatients().subscribe(data=>{
      sessionStorage.setItem("data", JSON.stringify(data));
      this.router.navigate(['main/appointment/viewappointment']);
    },
    error=>{
        this.loading = false;
        this.message = error.data;
    });
  }
}

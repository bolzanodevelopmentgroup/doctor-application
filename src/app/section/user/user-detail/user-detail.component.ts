import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SharedService } from '../../../component/shared/shared.service';
import { User } from '../model/user';
import { UserDetail } from '../model/user-detail';
import { Patient } from '../../../section/patient/model/patient';
import { UserService } from '../service/user.service';
import { Appointment, Schedule } from '../../../section/appointment/model/appointment';
import { AppointmentService } from '../../../section/appointment/service/appointment.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
import { IMyDpOptions, IMyDateModel } from 'mydatepicker';
@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent implements OnInit {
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
  id: number = 0;
  private sub: any;
  reviews : any[] = [];
  dtOptions: IMyDpOptions = {
    // other options...
    dateFormat: 'dd/mm/yyyy',
  };
  constructor(private _sharedService: SharedService, private _usrService : UserService,private route: ActivatedRoute, private _appService : AppointmentService) { 
    let dt = new Date();
    this.appDate =  { date: { year: dt.getFullYear(), month: dt.getMonth() + 1, day: dt.getDate() } };
    _sharedService.yesEmitted$.subscribe(
      text => {
          if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'DOCAPPOINTMENTCANCELE') {
              this.cancelAppointmentData(this.selectedAppObject);
          } 
          if(text.Action===DialogAction.DELETE.toString() && text.Page==="USERDELETE") {
            this.selectedObject = text.Data;
            this.delete();
        } 
      });
  }
  color:string = 'doc-list hoverList';
  defaultStyle:string = 'doc-list outList';
  hoveredDivId :number;
  changeStyle($event, id, index){
    $event.type == 'mouseover' ? this.hoveredDivId = id : this.hoveredDivId = null;      
  }
  setUser (usr : User) : void {
      this.usrData = usr;
      if(this.usrData['UserClinic'] !== null && this.usrData['UserClinic'].length>0) {
        this.userClinic = this.usrData['UserClinic'][0].AssociateClinicId;
        let date = this.appDate.date.year + '-' + this.appDate.date.month + '-'+ this.appDate.date.day;
        this.getAppointmentForDay(date);
      }
     
  }
  getUsers(id : number) : void {
    this.loading = true;
    this._usrService.getUsers().subscribe(data=>{
      this.loading = false;
      this.Users  = data;
      if(id != undefined && id != null){
          var data = this.Users.filter(function(user){
            return (user.UserId === id);
          })
          if(data.length>0){
            this.usrData = data[0];
            this.hoveredDivId = this.usrData.UserId;
             if(this.usrData['UserClinic'] !== null) {
               this.userClinic = this.usrData['UserClinic'][0].AssociateClinicId;
               let date = this.appDate.date.year + '-' + this.appDate.date.month + '-'+ this.appDate.date.day;
               this.getAppointmentForDay(date);
             }
            
           
          } 
      }

    },
    error=>{
        this.loading = false;
        this.message = error.data;
    });
}

  ngOnInit() {
    this.usrData = null;
    var id : number;
    this.id = 0;
    this.sub = this.route.params.subscribe(params => {     
      id = +params['id'];    
      this.id = id;
   });
    this.getUsers(id); 
  }
  ngAfterViewChecked() {
    this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
    this._sharedService.emitChange(true);
  }
  deleteUser(usr : User) :void {
    this.selectedObject = usr;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(), true, DialogAction.DELETE.toString(), "USERDELETE", this.selectedObject );   
  }
  delete() : void {
    this.loading = true;
    this._usrService.deleteUser( this.selectedObject).subscribe(data=>{
      this.listLoading = false;
      this.message = "User " + ActionMessage.DELETESUCCESS.toString();
      this.ngOnInit();
    },
    error=>{
        this.loading = false;
        this.message = error.data;
    });
}
  getAppointmentForDay(date:string) : void {
    this.apploading = true;
     this._appService.getDoctorAppointmentForDateRange(this.usrData.UserId, this.userClinic, date, date).subscribe(data=>{
       this.appointments = data;
       this.patientsData = [];
       var ptData : any [] = [];
       for(let i=0; i<this.appointments.length; i++) {
          if(ptData.indexOf(this.appointments[i].AppointmentPatientName)==-1) {
            this.patientData = new Patient(this.appointments[i].AppointmentPatientId,this.appointments[i].AppointmentPatientName.split(' ')[0],this.appointments[i].AppointmentPatientName.split(' ')[1],'','',null,'','','','','',this.appointments[i].AppointmentPatientContactNo,null,'',null,this.appointments[i].AppointmentPatientMail,'','','',null,null,'');
            ptData.push(this.appointments[i].AppointmentPatientName);
            this.patientsData.push(this.patientData);

          }
       }
       this.apploading = false;
     },error=>{

     });
  }
  onDateChanged(event: IMyDateModel) {
    if(event.date != null && event.date.year != 0) {
      let date = event.date.year + '/' + event.date.month + '/'+ event.date.day;
      this.getAppointmentForDay(date);
    } else {
       return;
    }
  }
  hideMessage() : void {
    setTimeout(() => {
      this.isErrorMessage  = false;
      this.isSuccessMessage  = false;   
      this.message = '';
    }, 1000);
  }
  cancelAppointmentData(data : Appointment) {
    this._appService.cancelAppointment(data.AppointmentDoctorId, data.AppointmentClinicId, data.AppointmentDay, data.AppointmentTime ).subscribe(data=>{
        this.isSuccessMessage = true;
        this.hideMessage();
        let date = this.appDate.date.year + '-' + this.appDate.date.month + '-'+ this.appDate.date.day; 
        this.getAppointmentForDay(date);
        this.message = "Appointment canceled successfully";
    }, error=> {
      this.isErrorMessage = true;
      this.message = "Appointment not canceled";
    })
 }
  cancelAppointment(data : Appointment) {
    this.selectedAppObject =data;
    this._sharedService.emitDialog(true, "Deactivate", ActionMessage.CANCEL.toString(),true,DialogAction.DELETE.toString(), 'DOCAPPOINTMENTCANCELE' );  

  }
  bookAppointment(usr : User) {
    this._sharedService.overlay( {'module' :'USER','type' : 'Appointment','isShow' : true,'data' : usr, 'secondData' : null});
  }
  updateDetail(data : Appointment) : void {
    
  }

  showReview() {
    this._usrService.getReviewByDoc(this.selectedObject.UserId).subscribe(data=>{
      this.reviews = data;
     
   },error => {
      
   })
  };
  ApproveReview(rev: any) {
    this._usrService.UpdateReviewStatus({'ReviewStatus' : 1, 'PatientId' : rev.PatientId}).subscribe(data=>{
      
      this.showReview();
   },error => {
      
   })
  } 
  RemoveReview(rev: any) {
    this._usrService.DeleteClientReview(rev.ReviewId).subscribe(data=>{
     
      this.showReview();
   },error => {
      
   })
  }
}

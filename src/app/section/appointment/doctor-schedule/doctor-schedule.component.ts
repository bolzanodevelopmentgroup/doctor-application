import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { ActivatedRoute } from '@angular/router';
import { User } from '../../user/model/user';
import { UserDetail } from '../../user/model/user-detail';
import { UserService } from '../../user/service/user.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
import { TimeSlot } from '../../master/model/time-slot';
import { TimeslotMasterService } from '../../master/services/timeslot-master.service';
import { Clinic } from '../../master/model/clinic';
import { ClinicMasterService } from '../../master/services/clinic-master.service';
import { Appointment, Schedule } from '../model/appointment';
import { AppointmentService } from '../service/appointment.service';
import { IMyDrpOptions } from 'mydaterangepicker';
import { IMyDpOptions, IMyDateModel } from 'mydatepicker';
import * as $ from 'jquery';
import * as moment from 'moment';
import { OnChanges } from '@angular/core/src/metadata/lifecycle_hooks';

@Component({
  selector: 'app-doctor-schedule',
  templateUrl: './doctor-schedule.component.html',
  styleUrls: ['./doctor-schedule.component.css']
})
export class DoctorScheduleComponent implements OnInit {
  usrData: UserDetail ;
  loading: boolean = false;
  message: string = '';
  Users : UserDetail[];
  selectedObject : UserDetail;
  Userloading : boolean = false;
  schedulingLoading : boolean = false;
  isAdd : boolean = true;
  isErrorMessage : boolean = false;
  isSuccessMessage : boolean = false;
  id: number;
  timeSlotsData : TimeSlot[];
  clinics :Clinic[]; 
  clinicsData :Clinic[]; 
  schedule : Schedule;
  private sub: any;
  calendarOptions:any = {};
  appointment : Appointment ;
  appointmentData :Appointment[]; 
  scheduleData : Schedule[];
  appointmentDay : any = {};
  appointmentCopyDay: any = {};
  scheduleDate : any = {};
  scheduleClinicId : number = null;
  scheduleLoading : boolean = false;
  selectedScheduleObject : any = {};
  appDate : any;
  dates: Array<any>=[];
  disableSchedule: boolean = true;
  myDateRangePickerOptions: IMyDrpOptions = {
    dateFormat: 'dd/mm/yyyy',
    firstDayOfWeek: 'mo',
    sunHighlight: true,
    height: '100%',
    width: '100%',
    inline: true,
    alignSelectorRight: false,
    indicateInvalidDateRange: true
   };
   scheduleDateOption: IMyDrpOptions = {
    dateFormat: 'dd/mm/yyyy',
    firstDayOfWeek: 'mo',
    sunHighlight: true,
    height: '100%',
    width: '100%',
    inline: false,
    alignSelectorRight: false,
    indicateInvalidDateRange: true 
   };
   copyDateOption: IMyDrpOptions = {
    dateFormat: 'dd/mm/yyyy',
    firstDayOfWeek: 'mo',
    sunHighlight: true,
    height: '100%',
    width: '100%',
    inline: false,
    alignSelectorRight: false,
    indicateInvalidDateRange: true 
   };
   dtOptions: IMyDpOptions = {
    // other options...
    dateFormat: 'dd/mm/yyyy',
  };
  constructor(private _sharedService: SharedService, private _usrService : UserService,private route: ActivatedRoute, private _srvTimeSlot : TimeslotMasterService, private _clinicService : ClinicMasterService, private _appService : AppointmentService) { 
    this.appointment  =  new  Appointment(null,null,'',null,'',null,'',null,'','',null,'','','',null,'',false,'',false,'','','','','',false,false,'');
    _sharedService.yesEmitted$.subscribe(
      text => {
          if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'DOCTOR SCHEDULE') {
              this.deleteScheduleData();
          } if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'DOCTORDEACTIVE') {
             this.deactiveData();
          }  if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'APPOINTMENTDOCCANCELE') {
                this.cancelAppointmentData();
           } if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'DOCTORALLDEACTIVE') {
            this.deactiveAllData();
          } if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'DOCTORALLACTIVE') {
            this.activeAllData();
          } else {
              this.selectedScheduleObject = {};
          }
      });
      _sharedService.bookingEmitted$.subscribe(
        text => {
           
            this.searchSchedule();
          
        });
        let dt = new Date();
        this.appDate =  { date: { year: dt.getFullYear(), month: dt.getMonth() + 1, day: dt.getDate() } };
  }
  getClinic() : void {
    this.loading = true;
    this._clinicService.getClinic().subscribe(data=>{
      this.loading = false;
      this.clinics  = data;
    },
    error=>{
        this.loading = false;
        this.message = error.data;
    });
}
deactiveData() : void {
  this.scheduleLoading = true;
  let date = this.selectedScheduleObject.date;
  let time = this.selectedScheduleObject.time;
  this._appService.deactivateSchedule(this.usrData.UserId,this.scheduleClinicId ,date, time).subscribe(data => {
   this.message = "Deactivates successfully!" ;
   this.isSuccessMessage = true;
   let scDate  = this.scheduleData.filter(function(data){
    return (data.StartDate === date)
  })
  if(scDate.length>0){
    var schData = scDate[0].AppointmentSchedule.filter(function(data){
      return (data.AppointmentTime === time)
    })
    if(schData.length>0) {
      schData[0].AppointmentIsScheduledActive = false;
    }
  }
   this.searchSchedule();
   this.hideMessage() ;
  }, error => {
   this.message = error.data ;
   this.isErrorMessage = true;
   this.scheduleLoading = false;
   this.hideMessage() ;
  });
}
activeAllData() : void {
  this.scheduleLoading = true;
  let date = JSON.parse(this.selectedScheduleObject.date); 
  this._appService.activateAllSchedule(this.usrData.UserId,this.scheduleClinicId ,date).subscribe(data => {
   this.message = "Activated successfully!" ;
   this.isSuccessMessage = true;
   
   this.searchSchedule();
   this.hideMessage() ;
  }, error => {
   this.message = error.data ;
   this.isErrorMessage = true;
   this.scheduleLoading = false;
   this.hideMessage() ;
  });
}

deactiveAllData() : void {
  this.scheduleLoading = true;
  let date = JSON.parse(this.selectedScheduleObject.date); 
  this._appService.deactivateAllSchedule(this.usrData.UserId,this.scheduleClinicId ,date).subscribe(data => {
   this.message = "Deactivated successfully!" ;
   this.isSuccessMessage = true;
   
   this.searchSchedule();
   this.hideMessage() ;
  }, error => {
   this.message = error.data ;
   this.isErrorMessage = true;
   this.scheduleLoading = false;
   this.hideMessage() ;
  });
}


activateSchedule(day : string, scTime : string) : void {
  this.scheduleLoading = true;
  let date = day;
  let time = scTime;
  this._appService.activateSchedule(this.usrData.UserId,this.scheduleClinicId ,date, time).subscribe(data => {
   this.message = "Activated successfully!" ;
   this.isSuccessMessage = true;
   let scDate  = this.scheduleData.filter(function(data){
    return (data.StartDate === date)
  })
  if(scDate.length>0){
    var schData = scDate[0].AppointmentSchedule.filter(function(data){
      return (data.AppointmentTime === time)
    })
    if(schData.length>0) {
      schData[0].AppointmentIsScheduledActive = true;
      schData[0].AppointmentIsBooked = false;
      schData[0].AppointmentIsCancelled = false;
    }
  }
   this.searchSchedule();
   this.hideMessage() ;
  }, error => {
   this.message = error.data ;
   this.isErrorMessage = true;
   this.scheduleLoading = false;
   this.hideMessage() ;
  });
}

setClinic( UserData : UserDetail) {
  this.clinicsData = [];
   let clicData = this.clinics.filter(function(clinic){
       return (clinic.OrganizationId === UserData.OrganizationId);
   });
   
    for(let i=0; i < UserData.UserClinic.length; i++) {
         let cData = clicData.filter(function(clinic){
            return (clinic.ClinicId === UserData.UserClinic[i].AssociateClinicId);
         });
         if(cData.length>0) {
           this.clinicsData.push(cData[0]);
         }
         
    }
    this.schedule = new Schedule('','',null, true, true, true, true, true, true, false);
    window.setTimeout(function(){
      $('#timeMon').click();
      $('#timeTue').click();
      $('#timeWed').click();
      $('#timeThu').click();
      $('#timeFri').click();
      $('#timeSat').click();
    },0)
    
}
  getUsers(id : number) : void {
    this.Userloading = true;
    this._usrService.getUsersList().subscribe( data=> {
     
      this.Users = data;//.filter((usr) => usr.UserRoleId < 3 )
      if(id != undefined && id != null){
          var data = this.Users.filter(function(user){
            return (user.UserId === id);
          })
          if(data.length>0){
            this.usrData = data[0];
            this.hoveredDivId = this.usrData.UserId;
            this.setClinic(this.usrData)  ;
          } 

      }
      this.Userloading = false;
    },
    error=>{
        this.loading = false;
        this.message = error.data;
    });
  }
  getTimeSlotDetail() : void {
    this.loading = true;
     this._srvTimeSlot.getTimeSlots().subscribe(
       data=>{
           this.loading = false;
           this.timeSlotsData  = data;
       },
       error=>{
          this.loading = false;
       }
     );
  } 
  hideMessage() : void {
    setTimeout(() => {
      this.isErrorMessage  = false;
      this.isSuccessMessage  = false;   
      this.message = '';
    }, 5000);
  }
  ClearData() : void {
    for(let i=0; i<this.timeSlotsData.length;i++) {
      this.timeSlotsData[i]['isChecked'] = false;
    }
    this.appointment.AppointmentClinicId = null;
  }
  saveDoctorSchedule(): void {
    this.message = '';
    if (this.appointment.AppointmentClinicId === null || this.appointment.AppointmentClinicId === 0) {
       this.message = 'Please select clinic!'; 
       this.isErrorMessage = true;
       return;
    }
    this.appointmentData = [];
    
    for(let i=0; i<this.timeSlotsData.length;i++) {
       if(this.timeSlotsData[i]['isChecked']) {
           var appointment = new  Appointment(null,this.usrData.UserId,this.usrData.UserName,this.timeSlotsData[i].SlotId,this.timeSlotsData[i].SlotDescription ,this.appointment.AppointmentClinicId,'',null,'','',null, '',this.timeSlotsData[i].SlotDescription,'',null,'',false,'',false,'','','','','',false,false,'');
           this.appointmentData.push(appointment);
       }
    }
     if(this.appointmentData.length===0){
        this.message = 'Please select atleast one time slot!'; 
        this.isErrorMessage = true;
        return;
     }
    this.schedulingLoading = true;
    var selectedDate =  this.appointmentDay.formatted.split('-');
    this.schedule.StartDate = selectedDate[0];
    if(selectedDate.length ==2 && selectedDate[1] !== 'Select End Date') {
      this.schedule.EndDate = selectedDate[1];
    }
    this.schedule.AppointmentSchedule = this.appointmentData;
    
    this._appService.data = this.schedule;
    this._appService.saveSchedule().subscribe(data=>{
      this.schedulingLoading = false;
      this.message = 'Dosctor schedule '+ ActionMessage.SAVESUCCESS.toString();
      this.isSuccessMessage  =true;
      this.isErrorMessage = false;
      this.hideMessage() ;
      this.ClearData();
      this.cancelData();
    },
    error=>{
        this.schedulingLoading = false;
        this.message = error.data;
        this.isSuccessMessage  =true;
        this.isErrorMessage = true;
        this.hideMessage() ;
    });
  }
  color:string = 'doc-list hoverList';
  defaultStyle:string = 'doc-list outList';
  hoveredDivId :number;
  changeStyle($event, id, index){
    $event.type == 'mouseover' ? this.hoveredDivId = id : this.hoveredDivId = null;      
  }
  cancelAppointmentData() {
    this.scheduleLoading = true;
    let date = this.selectedScheduleObject.date;
    let time = this.selectedScheduleObject.time;
    this._appService.cancelAppointment(this.usrData.UserId,this.scheduleClinicId ,date, time ).subscribe(data=>{
        this.isSuccessMessage = true;
        this.scheduleLoading = false;
        this.searchSchedule();
        this.message = "Appointment canceled successfully";
        this.hideMessage() ;
    }, error=> {
      this.isErrorMessage = true;
      this.message = "Appointment not canceled";
      this.hideMessage() ;
    })
 }
  cancelAppointment(date : string, time : string) {
    this.selectedScheduleObject = {'date' : date, 'time' : time};
   
    this._sharedService.emitDialog(true, "Cancel", ActionMessage.CANCEL.toString(),true,DialogAction.DELETE.toString(), 'APPOINTMENTDOCCANCELE' );  

  }
  ngOnInit() {
    var id : number;
    this.sub = this.route.params.subscribe(params => {
       id = +params['id'];
    });
    this.getClinic();
    this.getUsers(id);
    this.getTimeSlotDetail();
   
  }
  deleteScheduleData() {
     this.scheduleLoading = true;
     let date = this.selectedScheduleObject.date;
     let time = this.selectedScheduleObject.time;
     this._appService.deleteSchedule(this.usrData.UserId,this.scheduleClinicId ,date, time).subscribe(data => {
      this.message = "Deleted successfully!" ;
      this.isSuccessMessage = true;
      
      this.searchSchedule();
      this.hideMessage() ;
     }, error => {
      this.message = error.data ;
      this.isErrorMessage = true;
      this.scheduleLoading = false;
      this.hideMessage() ;
     });
  }

  deleteSchedule(date : string, time : string) {
    this.selectedScheduleObject = {'date' : date, 'time' : time};
    this._sharedService.emitDialog(true, "Delete", ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(), 'DOCTOR SCHEDULE' );      
  }
  addSchedule () {
    this.message = '';
    this.isErrorMessage = false;
    this.isSuccessMessage = false;
  }
  showSchedule () {
    this.message = '';
    this.isErrorMessage = false;
    this.isSuccessMessage = false;
  }
  searchSchedule() {
    this.dates = [];
    if(this.scheduleDate === null || this.scheduleDate.formatted === undefined || this.scheduleDate.formatted === '') {
      this.message = 'Please select date !';
      this.isErrorMessage = true;
      this.hideMessage() ;
      return;
    }
    if (this.scheduleClinicId === null || this.scheduleClinicId === 0) {
      this.message = 'Please select clinic !';
      this.isErrorMessage = true;
      this.hideMessage() ;
      return;
   }
   this.scheduleLoading = true;
    var selectedDate =  this.scheduleDate.formatted.split('-');
    let StartDate = selectedDate[0];
    let EndDate = StartDate;
    if(selectedDate.length == 2 && selectedDate[1] !== 'Select End Date') {
      EndDate = selectedDate[1];
    }
      this._appService.getDoctorScheduleForMultipleDay(this.usrData.UserId,this.scheduleClinicId,StartDate, EndDate).subscribe(
        data=> {
           this.scheduleData = data;
           this.scheduleData.forEach(item=> item.Checked = false);
           this.scheduleLoading = false;
        },
        error=>{
          this.scheduleLoading = false;
        }
      );
  }
  clickday(date, jsEvent, view): void {
    this.appointmentDay = JSON.stringify(date);
   
  }
  ngAfterViewChecked() {
    this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
    this._sharedService.emitChange(true);
  };
  getDoctorSchedule() : void {
     /*this._appService.getDoctorScheduleForDay().subscribe(
       data => { this.appointmentData = data; },
       error => {}
     );*/
  }
  cancelData() : void {
    for(let i=0; i<this.timeSlotsData.length;i++) {
       this.timeSlotsData[i]['isChecked'] = false;
    }
    this.schedule.isFriday = false;
    this.schedule.isMonday = false;
    this.schedule.isSaturday = false;
    this.schedule.isSunday = false;
    this.schedule.isThursday = false;
    this.schedule.isTuesday = false;
    this.schedule.isWedneday = false;
    this.appointmentDay = {};
    this.appointmentCopyDay = {};
    this.appointment.AppointmentClinicId = null;
    $('.headerclearbtn').click();
  }
  bookAppointment(date :string, time : number) {
    this._sharedService.overlay( {'module' :'USER','type' : 'Appointment','isShow' : true,'data' : this.usrData, 'secondData' : null, 'thirdData' : {date : date, time :time}});
  }
  deactivateSchedule(date : string, time : string) {
    this.selectedScheduleObject = {'date' : date, 'time' : time};
    this._sharedService.emitDialog(true, "Deactivate", ActionMessage.DEACTIVATE.toString(),true,DialogAction.DELETE.toString(), 'DOCTORDEACTIVE' );  
  }

  deactivateAllSchedule() {
    this.selectedScheduleObject = {'date' :JSON.stringify(this.dates)};
    this._sharedService.emitDialog(true, "Deactivate", ActionMessage.DEACTIVATE.toString(),true,DialogAction.DELETE.toString(), 'DOCTORALLDEACTIVE' );  
  }

  activateAllSchedule() {
    this.selectedScheduleObject = {'date' :JSON.stringify(this.dates)};
    this._sharedService.emitDialog(true, "Activate", ActionMessage.ACTIVATE.toString(),true,DialogAction.DELETE.toString(), 'DOCTORALLACTIVE' );  
  }

  

  setDeactivatedDates(data: any)
  {
    if(!data.Checked) {
      this.dates.push({"Date": data.StartDate})
    } else {
      let ind = this.dates.findIndex(item=> item.Date==data.StartDate);
      this.dates.splice(ind, 1);
    }
    if(this.dates.length==0){
      this.disableSchedule = true;
    } else {
      this.disableSchedule = false;
    }
  }

  copyDoctorSchedule() : void {
    
    if(this.appDate === null) {
      this.message = 'Please select schedule date!'; 
      this.isErrorMessage = true;
      return;
    }
    
    if(this.appointmentCopyDay === null || this.appointmentCopyDay.formatted === '') {
      this.message = 'Please select copy date range !';
      this.isErrorMessage = true;
      this.hideMessage() ;
    }
    if(this.scheduleClinicId === null || this.scheduleClinicId === 0) {
      this.message = 'Please select clinic !';
      this.isErrorMessage = true;
      this.hideMessage() ;
    }
    var selectedDate =  this.appointmentCopyDay.formatted.split('-');
    this.schedule.StartDate = selectedDate[0];
    if(selectedDate.length ==2 && selectedDate[1] !== 'Select End Date') {
      this.schedule.EndDate = selectedDate[1];
    } else {
      this.schedule.EndDate = selectedDate[0];
    }
    this.schedule.AppointmentSchedule = this.appointmentData;
    this.schedulingLoading = true;
    let date = this.appDate.date.day + '/' + this.appDate.date.month + '/'+ this.appDate.date.year;
    this.schedule.Day =  date;
    this.schedule.DoctorId =  this.usrData.UserId;
    this.schedule.ClinicId =  this.scheduleClinicId;
    this._appService.data = this.schedule;
    this._appService.copySchedule().subscribe(data=>{
      this.schedulingLoading = false;
      this.message = 'Dosctor schedule '+ ActionMessage.COPYSUCCESS.toString();
      this.isSuccessMessage  =true;
      this.isErrorMessage = false;
      this.hideMessage() ;
       this.appDate= '';
       this.appointmentCopyDay = {};
    },
    error=>{
        this.schedulingLoading = false;
        this.message = error.data;
        this.isSuccessMessage  =true;
        this.isErrorMessage = true;
        this.hideMessage() ;
    });
  }
 
}

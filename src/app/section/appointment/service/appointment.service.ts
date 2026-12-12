import { Injectable } from '@angular/core';
import { Action } from '../../../section/master/model/action';
import { Appointment, Schedule } from '../model/appointment'; 
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';
@Injectable()
export class AppointmentService {
  http:HttpClientService;
  cookie : CookiesService;
  objAction : Action;
  data : Schedule;
  appointmentData : Appointment;
  constructor(http : HttpClientService, cook : CookiesService) {
     this.http = http;
     this.cookie = cook;
     this.objAction  = new Action(this.http,  this.cookie);
  }
  saveSchedule() : Observable<Appointment> {   
     this.objAction.header = null;
     this.objAction.data = this.data;
     this.objAction.path = 'api/Appointment/CreateAppointmentschedule';
     return this.objAction.save();
  }
  saveAppointment() : Observable<Appointment> {   
    this.objAction.header = null;
    this.objAction.data = this.appointmentData;
    this.objAction.path = 'api/Appointment/UpdateAppointment';
    return this.objAction.update();
 }
 getPatientAppointment(patientId : number) : Observable<Appointment[]> {
    this.objAction.path = 'api/Appointment/GetPatientAppointmentDetail?PatientId='+patientId;
    return this.objAction.get();
 }
 getDoctorAppointmentForDateRange(DocId: number, ClinicId: number, StartDate: string, EndDate : string) :   Observable<Appointment[]> {
  this.objAction.path = 'api/Appointment/GetAppointmentForDateRange?DoctorId='+DocId + '&ClinicId='+ClinicId+'&StartDate='+StartDate + '&EndDate='+EndDate ;
  return this.objAction.get();
}
getDoctorAppointment( StartDate: string, EndDate : string) :   Observable<Appointment[]> {
  this.objAction.path = 'api/Appointment/GetAppointmentsByRole?StartDate='+StartDate + '&EndDate='+EndDate ;
  return this.objAction.get();
}
getUpcoming7Days(StartDate: string) :   Observable<Appointment[]> {
  this.objAction.path = 'api/Appointment/GetUpcoming7DaysAppointment?StartDate='+StartDate;
  return this.objAction.get();
}

  getDoctorAppointmentForMonth(DocId: number, ClinicId: number, Month: number, Year : number) :   Observable<Appointment[]> {
     this.objAction.path = 'api/Appointment/GetAppointmentForMonth?DoctorId='+DocId + '&Month='+Month + '&ClinicId='+ClinicId ;
     return this.objAction.get();
  }
  getDoctorAppointmentForDay(DocId: number, ClinicId: number, Date: string) :   Observable<Appointment[]> {
    this.objAction.path = 'api/Appointment/GetAppointmentForDay?DoctorId='+DocId + '&Date='+Date + '&ClinicId='+ClinicId ;
    return this.objAction.get();
 }
 getDoctorAppointmentForWeek(DocId: number, ClinicId: number, StartDate: string, EndDate: string) :   Observable<Appointment[]> {
  this.objAction.path = 'api/Appointment/GetAppointmentForYear?DoctorId='+DocId + '&Month='+StartDate + '&ClinicId='+ClinicId ;
  return this.objAction.get();
}
  getAppointmentForDay() :   Observable<Appointment[]> {
    this.objAction.path = 'api/Appointment/GetAppointmentForDay';
    return this.objAction.get();
  }
  getDoctorScheduleForDay(docId : number, clinicId : number, startDate : string) :   Observable<Appointment[]> {
    this.objAction.path = 'api/Appointment/GetDoctorScheduleForDay?DoctorId='+docId + '&ClinicId='+ clinicId + '&EnteredDate='+startDate;
    return this.objAction.get();
  }
  getDoctorScheduleForMultipleDay(docId : number, clinicId : number, startDate : string, endDate : string) :   Observable<Schedule[]> {
    this.objAction.path = 'api/Appointment/GetDoctorScheduleForMultipleDay?DoctorId='+docId + '&ClinicId='+ clinicId + '&StartDate='+startDate + '&EndDate='+endDate;
    return this.objAction.get();
  }
  updateAppointment() : Observable<Appointment> {
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/Appointment/UpdateAppointment';
    return this.objAction.update();
  }
  deleteSchedule(docId : number, clinicId : number, date : string, time : string) :   Observable<string> {
    this.objAction.path = 'api/Appointment/DeleteDoctorScheduled?DoctorId='+docId + '&ClinicId='+ clinicId + '&Date='+date + '&Time='+time;
    return this.objAction.delete();
  }
  deactivateSchedule(docId : number, clinicId : number, date : string, time : string) :   Observable<any> {
    this.objAction.path = 'api/Appointment/DeActivateDoctorScheduled?DoctorId='+docId + '&ClinicId='+ clinicId + '&Date='+date + '&Time='+time;
    return this.objAction.update();
  }
  deactivateAllSchedule(docId : number, clinicId : number, date : string) :   Observable<any> {
    this.objAction.path = 'api/Appointment/DeActivateDoctorForDateScheduled' ;
    this.objAction.data = {"DoctorId": docId, "ClinicId": clinicId,"Dates": date };
    return this.objAction.save();
  }
  activateAllSchedule(docId : number, clinicId : number, date : string) :   Observable<any> {
    this.objAction.path = 'api/Appointment/ActivateDoctorForDateScheduled' ;
    this.objAction.data = {"DoctorId": docId, "ClinicId": clinicId,"Dates": date };
    return this.objAction.save();
  }
  activateSchedule(docId : number, clinicId : number, date : string, time : string) :   Observable<any> {
    this.objAction.path = 'api/Appointment/ActivateDoctorScheduled?DoctorId='+docId + '&ClinicId='+ clinicId + '&Date='+date + '&Time='+time;
    return this.objAction.update();
  }
  
 
  cancelAppointment(docId : number, clinicId : number, date : string, time : string) :   Observable<any> {
    this.objAction.path = 'api/Appointment/CancelAppointment?DoctorId='+docId + '&ClinicId='+ clinicId + '&Date='+date + '&Time='+time;
    return this.objAction.update();
  }

  copySchedule():   Observable<string> {
    this.objAction.data = this.data;
    this.objAction.path = 'api/Appointment/CopyDoctorScheduled';
    return this.objAction.save();
  }

  rescheduleSchedule(data : any):   Observable<string> {
    this.objAction.data = data;
    this.objAction.path = 'api/Appointment/RescheduleAppointment';
    return this.objAction.update();
  }
  getTimeSlots() :   Observable<any[]> {
    this.objAction.path = 'api/Slots/GetSlots'
   return this.objAction.get();
 }
  
}

import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { Complaint } from '../model/complaint';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';
@Injectable()
export class ComplaintService {

  http:HttpClientService;
  cookie : CookiesService;
  objAction : Action;
  data : Complaint;
  constructor(http : HttpClientService, cook : CookiesService) {
     this.http = http;
     this.cookie = cook;
     this.objAction  = new Action(this.http,  this.cookie);
  }
  saveComplaint() : Observable<Complaint> {   
     this.objAction.header = null;
     this.objAction.data = this.data;
     this.objAction.path = 'api/ChiefComplaint/CreateChiefComplaints';
     return this.objAction.save();
  }
   getComplaints() :   Observable<Complaint[]> {
     this.objAction.path = 'api/ChiefComplaint/GetChiefComplaints'
    return this.objAction.get();
  }
  updateComplaint() : Observable<Complaint> {   
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/ChiefComplaint/UpdateChiefComplaints'
    return this.objAction.update();
  }
  deleteComplaint(org : Complaint) : Observable<Complaint> {
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/ChiefComplaint/DeleteChiefComplaints?strChiefComplaintsId=' + org.ChiefComplaintId; 
    return this.objAction.delete();
 }

}

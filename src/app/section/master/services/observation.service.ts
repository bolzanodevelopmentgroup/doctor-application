import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { Observation } from '../model/observation';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';
@Injectable()
export class ObservationService {

  http:HttpClientService;
  cookie : CookiesService;
  objAction : Action;
  data : Observation;
  constructor(http : HttpClientService, cook : CookiesService) {
     this.http = http;
     this.cookie = cook;
     this.objAction  = new Action(this.http,  this.cookie);
  }
  saveObservation() : Observable<Observation> {   
     this.objAction.header = null;
     this.objAction.data = this.data;
     this.objAction.path = 'api/Observation/CreateObservation';
     return this.objAction.save();
  }
   getObservations() :   Observable<Observation[]> {
     this.objAction.path = 'api/Observation/GetObservation'
    return this.objAction.get();
  }
  updateObservation() : Observable<Observation> {   
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/Observation/UpdateObservation'
    return this.objAction.update();
  }
  deleteObservation(org : Observation) : Observable<Observation> {
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/Observation/DeleteObservation?strObservationId=' + org.ObservationId; 
    return this.objAction.delete();
 }

}

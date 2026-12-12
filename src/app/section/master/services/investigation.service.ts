import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { Investigation } from '../model/investigation';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';
@Injectable()
export class InvestigationService {

  http:HttpClientService;
  cookie : CookiesService;
  objAction : Action;
  data : Investigation;
  constructor(http : HttpClientService, cook : CookiesService) {
     this.http = http;
     this.cookie = cook;
     this.objAction  = new Action(this.http,  this.cookie);
  }
  saveInvestigation() : Observable<Investigation> {   
     this.objAction.header = null;
     this.objAction.data = this.data;
     this.objAction.path = 'api/Investigation/CreateInvestigation';
     return this.objAction.save();
  }
   getInvestigations() :   Observable<Investigation[]> {
     this.objAction.path = 'api/Investigation/GetInvestigation'
    return this.objAction.get();
  }
  updateInvestigation() : Observable<Investigation> {   
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/Investigation/UpdateInvestigation'
    return this.objAction.update();
  }
  deleteInvestigation(org : Investigation) : Observable<Investigation> {
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/Investigation/DeleteInvestigation?strInvestigationId=' + org.InvestigationId; 
    return this.objAction.delete();
 }

}

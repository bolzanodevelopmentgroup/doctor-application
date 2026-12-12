import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { Diagnoses } from '../model/diagnoses';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';
@Injectable()
export class DiagnoseService {

  http:HttpClientService;
  cookie : CookiesService;
  objAction : Action;
  data : Diagnoses;
  constructor(http : HttpClientService, cook : CookiesService) {
     this.http = http;
     this.cookie = cook;
     this.objAction  = new Action(this.http,  this.cookie);
  }
  saveDiagnoses() : Observable<Diagnoses> {   
     this.objAction.header = null;
     this.objAction.data = this.data;
     this.objAction.path = 'api/Diagnoses/CreateDiagnoses';
     return this.objAction.save();
  }
   getDiagnosess() :   Observable<Diagnoses[]> {
     this.objAction.path = 'api/Diagnoses/GetDiagnoses'
    return this.objAction.get();
  }
  updateDiagnoses() : Observable<Diagnoses> {   
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/Diagnoses/UpdateDiagnoses'
    return this.objAction.update();
  }
  deleteDiagnoses(org : Diagnoses) : Observable<Diagnoses> {
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/Diagnoses/DeleteDiagnoses?strDiagnosesId=' + org.DiagnosesId; 
    return this.objAction.delete();
 }

}

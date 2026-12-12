import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { MedicalHistory } from '../model/medical-history';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';
@Injectable()
export class MedicalHistoryService {

  http:HttpClientService;
    cookie : CookiesService;
    objAction : Action;
    data : MedicalHistory;
    constructor(http : HttpClientService, cook : CookiesService) {
      this.http = http;
      this.cookie = cook;
      this.objAction  = new Action(this.http,  this.cookie);
    }
    saveMedicalHistory() : Observable<MedicalHistory> {   
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/MedicalHistory/CreateMedicalHistory'
      return this.objAction.save();
   }
    getMedicalHistory() :   Observable<MedicalHistory[]> {
       this.objAction.path = 'api/MedicalHistory/GetMedicalHistory'
      return this.objAction.get();
    }
    updateMedicalHistory() : Observable<MedicalHistory> {   
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/MedicalHistory/UpdateMedicalHistory'
      return this.objAction.update();
   }
    deleteMedicalHistory(org : MedicalHistory) : Observable<MedicalHistory> {
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/MedicalHistory/DeleteMedicalHistory?strMedHistoryId=' + org.MedHistoryId; 
      return this.objAction.delete();
   }

}

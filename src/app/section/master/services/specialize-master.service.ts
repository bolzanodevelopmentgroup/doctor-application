import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { Specialize } from '../model/specialize';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';

@Injectable()
export class SpecializeMasterService {

 http:HttpClientService;
    cookie : CookiesService;
    objAction : Action;
    data : Specialize;
    constructor(http : HttpClientService, cook : CookiesService) {
       this.http = http;
       this.cookie = cook;
       this.objAction  = new Action(this.http,  this.cookie);
    }
    saveSpecialize() : Observable<Specialize> {   
       this.objAction.header = null;
       this.objAction.data = this.data;
       this.objAction.path = 'api/Specialize/CreateSpecialize';
       return this.objAction.save();
    }
     getSpecializes() :   Observable<Specialize[]> {
       this.objAction.path = 'api/Specialize/GetSpecialize';
      return this.objAction.get();
    }
    updateSpecialize() : Observable<Specialize> {   
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Specialize/UpdateSpecialize';
      return this.objAction.update();
    }
    deleteSpecialize(org : Specialize) : Observable<Specialize> {
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Specialize/DeleteSpecialize?strSpecializeId=' + org.SpecializeId; 
      return this.objAction.delete();
   }

}

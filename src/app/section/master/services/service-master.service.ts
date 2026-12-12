import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { Service } from '../model/service';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';
@Injectable()
export class ServiceMasterService {
    http:HttpClientService;
    cookie : CookiesService;
    objAction : Action;
    data : Service;
    constructor(http : HttpClientService, cook : CookiesService) {
       this.http = http;
       this.cookie = cook;
       this.objAction  = new Action(this.http,  this.cookie);
    }
    saveService() : Observable<Service> {   
       this.objAction.header = null;
       this.objAction.data = this.data;
       this.objAction.path = 'api/Services/CreateService'
       return this.objAction.save();
    }
    getServiceDetail() :   Observable<Service[]> {
       this.objAction.path = 'api/Services/GetServices'
      return this.objAction.get();
    }
    updateServiceDetail() : Observable<Service> {   
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Services/UpdateService'
      return this.objAction.update();
    }
    deleteService(org : Service) : Observable<Service> {
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Services/DeleteService?strServiceId=' + org.ServiceId; 
      return this.objAction.delete();
   }

}

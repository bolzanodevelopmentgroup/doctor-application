import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { Module } from '../model/module';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';

@Injectable()
export class ModuleServiceService {

   http:HttpClientService;
    cookie : CookiesService;
    objAction : Action;
    data : Module;
    constructor(http : HttpClientService, cook : CookiesService) {
      this.http = http;
      this.cookie = cook;
      this.objAction  = new Action(this.http,  this.cookie);
    }
    
  saveModule() : Observable<Module> {   
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Module/CreateModule'
      return this.objAction.save();
   }
   updateModule() : Observable<Module> {   
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Module/UpdateModule'
      return this.objAction.update();
   }
   getModule() : Observable<Module[]> {   
      this.objAction.path = 'api/Module/GetModule'
      return this.objAction.get();
   }
   deleteModule(objModule : Module) : Observable<Module> {
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Module/DeleteModule?strModuleId=' + objModule.ModuleId; 
      return this.objAction.delete();
   }

}

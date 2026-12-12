import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { ModuleAction } from '../model/module-action';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';

@Injectable()
export class ActionServiceService {

   http:HttpClientService;
    cookie : CookiesService;
    objAction : Action;
    data : ModuleAction;
    constructor(http : HttpClientService, cook : CookiesService) {
      this.http = http;
      this.cookie = cook;
      this.objAction  = new Action(this.http,  this.cookie);
    }
    
  saveModuleAction() : Observable<ModuleAction> {   
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Action/CreateAction'
      return this.objAction.save();
   }
   updateModuleAction() : Observable<ModuleAction> {   
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Action/UpdateAction'
      return this.objAction.update();
   }
   getModuleAction() : Observable<ModuleAction[]> {   
      this.objAction.path = 'api/Action/GetAction'
      return this.objAction.get();
   }
   deleteModuleAction(objModuleAction : ModuleAction) : Observable<ModuleAction> {
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Action/DeleteAction?strActionId=' + objModuleAction.ActionId; 
      return this.objAction.delete();
   }

}

import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { Role } from '../model/role';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';

@Injectable()
export class RoleMasterService {

  http:HttpClientService;
    cookie : CookiesService;
    objAction : Action;
    data : Role;
    constructor(http : HttpClientService, cook : CookiesService) {
       this.http = http;
       this.cookie = cook;
       this.objAction  = new Action(this.http,  this.cookie);
    }
    saveRole() : Observable<Role> {   
       this.objAction.header = null;
       this.objAction.data = this.data;
       this.objAction.path = 'api/UserRole/CreateRole';
       return this.objAction.save();
    }
     getRoles() :   Observable<Role[]> {
       this.objAction.path = 'api/UserRole/GetUserRole'
      return this.objAction.get();
    }
    updateRole() : Observable<Role> {   
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/UserRole/UpdateRole'
      return this.objAction.update();
    }
    deleteRole(org : Role) : Observable<Role> {
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/UserRole/DeleteRole?strRoleId=' + org.RoleId; 
      return this.objAction.delete();
   }


}

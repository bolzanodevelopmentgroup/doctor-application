import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Role } from '../model/role';
import { RoleMasterService } from '../services/role-master.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-role',
  templateUrl: './role.component.html',
  styleUrls: ['./role.component.css']
})
export class RoleComponent implements OnInit {

  srvData : Role = new Role(null,'');
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  roles : Role[];
  selectedObject : Role;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : RoleMasterService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'ROLE') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

 
  getRoleDetail() : void {
     this.listLoading = true;
     this._srvService.getRoles().subscribe(
       data=>{
           this.listLoading = false;
           this.roles  = data;
       },
       error=>{}
     );
  }
  clearData() : void {
        this.srvData.RoleId= null;
        this.srvData.RoleName="";
        this.isAdd= true;
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(), 'ROLE' );
     }
       
  }
  editRole(srvEditObject : Role) : void {
     this.isAdd = false;
     this.srvData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getRoleDetail();
  }
  saveRole() : void {
      this.loading = true;
      this._srvService.data = this.srvData;
      if(this.isAdd){
        this.addRole();
      } else {
        this.updateRole();
      }
  }
  addRole() :void { 
       this._srvService.saveRole().subscribe(data=>{
        this.loading = false;
        this.message = "Role "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getRoleDetail();
        this.hideMessage();
      },
      error=>{
          this.loading = false;
          if(error.data !== undefined) {
            this.message = error.data;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
          this.hideMessage();
      });
  }
  updateRole() :void {
     
      this._srvService.updateRole().subscribe(data=>{
        this.loading = false;
        this.message = "Role "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getRoleDetail();
        this.hideMessage();
      },
      error=>{
          this.loading = false;
          if(error.data !== undefined) {
            this.message = error.data;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
          this.hideMessage();
      });
  } 
  delete() :void {
      this.listLoading = true;
      this._srvService.deleteRole(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Role " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getRoleDetail();
        this.hideMessage();
      },
      error=>{
          this.listLoading = false;
          if(error.data !== undefined) {
            this.message = error.data;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
          this.hideMessage();
      });
  }
  hideMessage() : void {
    setTimeout(() => {
      this.message = '';
    }, 1000);
  }
  deletRole(org : Role) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(), 'ROLE' );      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }

}

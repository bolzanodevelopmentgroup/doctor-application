import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { ModuleAction } from '../model/module-action';
import { Module } from '../model/module';
import { ActionServiceService } from '../services/action-service.service';
import { ModuleServiceService } from '../services/module-service.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-action',
  templateUrl: './action.component.html',
  styleUrls: ['./action.component.css']
})
export class ActionComponent implements OnInit {

  
  srvData : ModuleAction = new ModuleAction(null,'',null,false,false,false,false);
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  modules : Module[];
  ModuleActions : ModuleAction[];
  selectedObject : ModuleAction;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : ActionServiceService, private _srvMdService : ModuleServiceService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'ACTION') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

 
  getModuleActionDetail() : void {
     this.listLoading = true;
     this._srvService.getModuleAction().subscribe(
       data=>{
           this.listLoading = false;
           this.ModuleActions  = data;
       },
       error=>{}
     );
  }
  clearData() : void {
        this.srvData.ActionId= null;
        this.srvData.ActionName="";
        this.srvData.ModuleId= null;
        this.srvData.IsAdd= false;
        this.srvData.IsDelete= false;
        this.srvData.IsEdit= false;
        this.srvData.IsView= false;
        this.isAdd= true;
  }
  getModule() : void {
      this.listLoading = true;
      this._srvMdService.getModule().subscribe(data=>{
        this.modules  = data;
      },
      error=>{
           if(error.data !== undefined) {             this.message = error.data;           } else {             this.message = JSON.parse(error._body).Message;           }
      });
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(),'ACTION' );
     }
       
  }
  editModuleAction(srvEditObject : ModuleAction) : void {
     this.isAdd = false;
     this.srvData = Object.assign(Object.create(srvEditObject), srvEditObject);
    
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getModuleActionDetail();
    this.getModule();
  }
  saveModuleAction() : void {
      this.loading = true;
      this._srvService.data = this.srvData;
      if(this.isAdd){
        this.addModuleAction();
      } else {
        this.updateModuleAction();
      }
  }
  addModuleAction() :void { 
       this._srvService.saveModuleAction().subscribe(data=>{
        this.loading = false;
        this.message = "ModuleAction "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getModuleActionDetail();
        this.hideMessage();
      },
      error=>{
          this.loading = false;
           if(error.data !== undefined) {             this.message = error.data;           } else {             this.message = JSON.parse(error._body).Message;           }
           this.hideMessage();
      });
    }
  updateModuleAction() :void {
     
      this._srvService.updateModuleAction().subscribe(data=>{
        this.loading = false;
        this.message = "ModuleAction "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getModuleActionDetail();
        this.hideMessage();
      },
      error=>{
          this.loading = false;
           if(error.data !== undefined) {             this.message = error.data;           } else {             this.message = JSON.parse(error._body).Message;           }
           this.hideMessage();
       });
  } 
  hideMessage() : void {
    setTimeout(() => {
      this.message = '';
    }, 1000);
  }
  delete() :void {
      this.listLoading = true;
      this._srvService.deleteModuleAction(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "ModuleAction " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getModuleActionDetail();
        this.hideMessage();
      },
      error=>{
          this.listLoading = false;
           if(error.data !== undefined) {             this.message = error.data;           } else {             this.message = JSON.parse(error._body).Message;           }
        this.hideMessage();
      });
  }
  deletModuleAction(org : ModuleAction) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(),'ACTION' );      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }
}

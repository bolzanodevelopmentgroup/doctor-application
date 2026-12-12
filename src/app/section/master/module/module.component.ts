import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Module } from '../model/module';
import { ModuleServiceService } from '../services/module-service.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-module',
  templateUrl: './module.component.html',
  styleUrls: ['./module.component.css']
})
export class ModuleComponent implements OnInit {

  srvData : Module = new Module(null,'',false);
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  Modules : Module[];
  selectedObject : Module;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : ModuleServiceService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'MODULE') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

 
  getModuleDetail() : void {
     this.listLoading = true;
     this._srvService.getModule().subscribe(
       data=>{
           this.listLoading = false;
           this.Modules  = data;
       },
       error=>{}
     );
  }
  clearData() : void {
        this.srvData.ModuleId= null;
        this.srvData.ModuleName="";
        this.isAdd= true;
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(), 'MODULE' );
     }
       
  }
  editModule(srvEditObject : Module) : void {
     this.isAdd = false;
     this.srvData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getModuleDetail();
  }
  saveModule() : void {
      this.loading = true;
      this._srvService.data = this.srvData;
      if(this.isAdd){
        this.addModule();
      } else {
        this.updateModule();
      }
  }
  addModule() :void { 
       this._srvService.saveModule().subscribe(data=>{
        this.loading = false;
        this.message = "Module "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getModuleDetail();
        this. hideMessage();
      },
      error=>{
          this.loading = false;
          if(error.data !== undefined) {
            this.message = error.data;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
          this. hideMessage();
      });
    }
  updateModule() :void {
     
      this._srvService.updateModule().subscribe(data=>{
        this.loading = false;
        this.message = "Module "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getModuleDetail();
        this. hideMessage();
      },
      error=>{
          this.loading = false;
          if(error.data !== undefined) {
            this.message = error.data;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
          this. hideMessage();
      });
  } 
  delete() :void {
      this.listLoading = true;
      this._srvService.deleteModule(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Module " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getModuleDetail();
        this. hideMessage();
      },
      error=>{
          this.listLoading = false;
          if(error.data !== undefined) {
            this.message = error.data;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
          this. hideMessage();
      });
  }
  hideMessage() : void {
    setTimeout(() => {
    
      this.message = '';
    }, 1000);
  }
  deletModule(org : Module) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(), 'MODULE'  );      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }
}

import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Specialize } from '../model/specialize';
import { SpecializeMasterService } from '../services/specialize-master.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-specialize',
  templateUrl: './specialize.component.html',
  styleUrls: ['./specialize.component.css']
})
export class SpecializeComponent implements OnInit {

 srvData : Specialize = new Specialize(null,'');
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  specializes : Specialize[];
  selectedObject : Specialize;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : SpecializeMasterService) { 
    this.isAdd= true;
    debugger
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'SPECIALIZE') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

 
  getSpecializeDetail() : void {
     this.listLoading = true;
     this._srvService.getSpecializes().subscribe(
       data=>{
           this.listLoading = false;
           this.specializes  = data;
       },
       error=>{}
     );
  }
  clearData() : void {
        this.srvData.SpecializeId= null;
        this.srvData.SpecializeText="";
        this.isAdd= true;
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(), 'SPECIALIZE' );
     }
       
  }
  editSpecialize(srvEditObject : Specialize) : void {
     this.isAdd = false;
     this.srvData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getSpecializeDetail();
  }
  saveSpecialize() : void {
      this.loading = true;
      this._srvService.data = this.srvData;
      if(this.isAdd){
        this.addSpecialize();
      } else {
        this.updateSpecialize();
      }
  }
  addSpecialize() :void { 
       this._srvService.saveSpecialize().subscribe(data=>{
        this.loading = false;
        this.message = "Specialize "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getSpecializeDetail();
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
  updateSpecialize() :void {
     
      this._srvService.updateSpecialize().subscribe(data=>{
        this.loading = false;
        this.message = "Specialize "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getSpecializeDetail();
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
      this._srvService.deleteSpecialize(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Specialize " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getSpecializeDetail();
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
  deletSpecialize(org : Specialize) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(), 'SPECIALIZE' );      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }
}

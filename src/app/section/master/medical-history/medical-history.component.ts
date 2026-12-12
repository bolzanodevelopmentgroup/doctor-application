import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { MedicalHistory } from '../model/medical-history';
import { MedicalHistoryService } from '../services/medical-history.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-medical-history',
  templateUrl: './medical-history.component.html',
  styleUrls: ['./medical-history.component.css']
})
export class MedicalHistoryComponent implements OnInit {

  srvData : MedicalHistory = new MedicalHistory(null,'','');
  loading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  listLoading : boolean = false;
  selectedObject : MedicalHistory;
  medicalHistoryData : MedicalHistory[];
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : MedicalHistoryService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString() && text.Page === 'MEDICAL') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

 
  getServiceDetail() : void {
    this.listLoading = true;
     this._srvService.getMedicalHistory().subscribe(
       data=>{
           this.listLoading = false;
           this.medicalHistoryData  = data;
       },
       error=>{}
     );
  }
  clearData() : void {
        this.srvData.MedHistoryId= null;
        this.srvData.MedHistoryHeaderText="";
        this.srvData.MedHistoryDiscription="";
        this.isAdd= true;
  }
  editMedicalHistory(srvEditObject : MedicalHistory) : void {
     this.isAdd = false;
     this.srvData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getServiceDetail();
  }
  addMedicalHistory() :void { 
      this._srvService.data = this.srvData;
      this._srvService.saveMedicalHistory().subscribe(data=>{
        this.loading = false;
        this.message = "MedicalHistory "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getServiceDetail();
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
  saveMedicalHistory() : void {
      this.loading = true;
      this._srvService.data = this.srvData;
      if(this.isAdd){
        this.addMedicalHistory();
      } else {
        this.updateMedicalHistory();
      }
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(),'MEDICAL' );
     }
       
  }
  updateMedicalHistory() :void {
    
      this._srvService.updateMedicalHistory().subscribe(data=>{
        this.loading = false;
        this.message = "MedicalHistory "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getServiceDetail();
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
  delete() : void {
     this.listLoading = true;
      this._srvService.deleteMedicalHistory(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "MedicalHistory " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getServiceDetail();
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
  deleteMedicalHistory(org : MedicalHistory) :void {
     this.selectedObject = org;
     this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(),'MEDICAL' );

  }
 ngAfterViewChecked() {
    this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
    this._sharedService.emitChange(true);
  }
}

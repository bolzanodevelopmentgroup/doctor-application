import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Diagnoses } from '../model/diagnoses';
import { DiagnoseService } from '../services/diagnose.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-diagnose',
  templateUrl: './diagnose.component.html',
  styleUrls: ['./diagnose.component.css']
})
export class DiagnoseComponent implements OnInit {

  diagnosData : Diagnoses = new Diagnoses(null,'');
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  diagnosess : Diagnoses[];
  selectedObject : Diagnoses;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : DiagnoseService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'DIAGNOSE') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

 
  getDiagnosesDetail() : void {
     this.listLoading = true;
     this._srvService.getDiagnosess().subscribe(
       data=>{
           this.listLoading = false;
           this.diagnosess  = data;
       },
       error=>{
          this.listLoading = false;
       }
     );
  }
  clearData() : void {
        this.diagnosData.DiagnosesId= null;
        this.diagnosData.DiagnosesDetail="";
        this.isAdd= true;
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(),'DIAGNOSE' );
     }
       
  }
  editDiagnoses(srvEditObject : Diagnoses) : void {
     this.isAdd = false;
     this.diagnosData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getDiagnosesDetail();
  }
  saveDiagnoses() : void {
      this.loading = true;
      this._srvService.data = this.diagnosData;
      if(this.isAdd){
        this.addDiagnoses();
      } else {
        this.updateDiagnoses();
      }
  }
  addDiagnoses() :void { 
       this._srvService.saveDiagnoses().subscribe(data=>{
        this.loading = false;
        this.message = "Diagnoses "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getDiagnosesDetail();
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
  updateDiagnoses() :void {
     
      this._srvService.updateDiagnoses().subscribe(data=>{
        this.loading = false;
        this.message = "Diagnoses "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getDiagnosesDetail();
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
      this._srvService.deleteDiagnoses(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Diagnoses " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getDiagnosesDetail();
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
  deletDiagnoses(org : Diagnoses) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString() ,'DIAGNOSE');      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }

}

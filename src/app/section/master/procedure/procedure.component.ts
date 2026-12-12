import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Procedure } from '../model/procedure';
import { ProcedureService } from '../services/procedure.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-procedure',
  templateUrl: './procedure.component.html',
  styleUrls: ['./procedure.component.css']
})
export class ProcedureComponent implements OnInit {

  procedureData : Procedure = new Procedure(null,'');
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  procedures : Procedure[];
  selectedObject : Procedure;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : ProcedureService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'PROCEDURE') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

 
  getProcedureDetail() : void {
     this.listLoading = true;
     this._srvService.getProcedures().subscribe(
       data=>{
           this.listLoading = false;
           this.procedures  = data;
       },
       error=>{
           this.listLoading = false;
       }
     );
  }
  clearData() : void {
        this.procedureData.ProcedureId= null;
        this.procedureData.ProcedureDetail="";
        this.isAdd= true;
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(), 'PROCEDURE'  );
     }
       
  }
  editProcedure(srvEditObject : Procedure) : void {
     this.isAdd = false;
     this.procedureData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getProcedureDetail();
  }

  saveProcedure() : void {
      this.loading = true;
      this._srvService.data = this.procedureData;
      if(this.isAdd){
        this.addProcedure();
      } else {
        this.updateProcedure();
      }
  }
  addProcedure() :void { 
       this._srvService.saveProcedure().subscribe(data=>{
        this.loading = false;
        this.message = "Procedure "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getProcedureDetail();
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
  updateProcedure() :void {
     
      this._srvService.updateProcedure().subscribe(data=>{
        this.loading = false;
        this.message = "Procedure "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getProcedureDetail();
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
      this._srvService.deleteProcedure(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Procedure " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getProcedureDetail();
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
  deletProcedure(org : Procedure) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(), 'PROCEDURE' );      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }

}

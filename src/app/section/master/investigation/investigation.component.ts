import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Investigation } from '../model/investigation';
import { InvestigationService } from '../services/investigation.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-investigation',
  templateUrl: './investigation.component.html',
  styleUrls: ['./investigation.component.css']
})
export class InvestigationComponent implements OnInit {

  investigationData : Investigation = new Investigation(null,'');
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  investigations : Investigation[];
  selectedObject : Investigation;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : InvestigationService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'INVESTIGATION' ) {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

 
  getInvestigationDetail() : void {
     this.listLoading = true;
     this._srvService.getInvestigations().subscribe(
       data=>{
           this.listLoading = false;
           this.investigations  = data;
       },
       error=>{
           this.listLoading = false;
       }
     );
  }
  clearData() : void {
        this.investigationData.InvestigationId= null;
        this.investigationData.InvestigationDetail="";
        this.isAdd= true;
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(),'INVESTIGATION' );
     }
       
  }
  editInvestigation(srvEditObject : Investigation) : void {
     this.isAdd = false;
     this.investigationData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getInvestigationDetail();
  }
  saveInvestigation() : void {
      this.loading = true;
      this._srvService.data = this.investigationData;
      if(this.isAdd){
        this.addInvestigation();
      } else {
        this.updateInvestigation();
      }
  }
  addInvestigation() :void { 
       this._srvService.saveInvestigation().subscribe(data=>{
        this.loading = false;
        this.message = "Investigation "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getInvestigationDetail();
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
  updateInvestigation() :void {
     
      this._srvService.updateInvestigation().subscribe(data=>{
        this.loading = false;
        this.message = "Investigation "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getInvestigationDetail();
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
  hideMessage() : void {
    setTimeout(() => {
    
      this.message = '';
    }, 1000);
  }
  delete() :void {
      this.listLoading = true;
      this._srvService.deleteInvestigation(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Investigation " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getInvestigationDetail();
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
  deletInvestigation(org : Investigation) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(),'INVESTIGATION' );      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }

}

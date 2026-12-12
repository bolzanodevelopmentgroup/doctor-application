import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Drug } from '../model/drug';
import { DrugServiceService } from '../services/drug-service.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-drugs',
  templateUrl: './drugs.component.html',
  styleUrls: ['./drugs.component.css']
})
export class DrugsComponent implements OnInit {

  drugData : Drug = new Drug(null,'','','');
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  drugs : Drug[];
  selectedObject : Drug;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : DrugServiceService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'DRUG') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

 
  getDrugDetail() : void {
     this.listLoading = true;
     this._srvService.getDrugs().subscribe(
       data=>{
           this.listLoading = false;
           this.drugs  = data;
       },
       error=>{
           this.listLoading = false;
       }
     );
  }
  clearData() : void {
        this.drugData.DrugsId= null;
        this.drugData.DrugsName="";
        this.drugData.DrugStrength="";
        this.drugData.DrugInstruction="";
        this.isAdd= true;
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(),'DRUG' );
     }
       
  }
  editDrug(srvEditObject : Drug) : void {
     this.isAdd = false;
     this.drugData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getDrugDetail();
  }
  saveDrug() : void {
      this.loading = true;
      this._srvService.data = this.drugData;
      if(this.isAdd){
        this.addDrug();
      } else {
        this.updateDrug();
      }
  }
  addDrug() :void { 
       this._srvService.saveDrug().subscribe(data=>{
        this.loading = false;
        this.message = "Drug "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getDrugDetail();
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
  updateDrug() :void {
     
      this._srvService.updateDrug().subscribe(data=>{
        this.loading = false;
        this.message = "Drug "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getDrugDetail();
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
  } ;
  hideMessage() : void {
    setTimeout(() => {
    
      this.message = '';
    }, 1000);
  }
  delete() :void {
      this.listLoading = true;
      this._srvService.deleteDrug(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Drug " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getDrugDetail();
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
  deletDrug(org : Drug) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(),'DRUG' );      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }

}

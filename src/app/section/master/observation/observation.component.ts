import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Observation } from '../model/observation';
import { ObservationService } from '../services/observation.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-observation',
  templateUrl: './observation.component.html',
  styleUrls: ['./observation.component.css']
})
export class ObservationComponent implements OnInit {

  observationData : Observation = new Observation(null,'');
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  observations : Observation[];
  selectedObject : Observation;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : ObservationService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'OBSERVATION') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

  getObservationDetail() : void {
     this.listLoading = true;
     this._srvService.getObservations().subscribe(
       data=>{
           this.listLoading = false;
           this.observations  = data;
       },
       error=>{
          this.listLoading = false;
       }
     );
  }
  clearData() : void {
        this.observationData.ObservationId= null;
        this.observationData.ObservationDetail="";
        this.isAdd= true;
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(),'OBSERVATION' );
     }
       
  }
  editObservation(srvEditObject : Observation) : void {
     this.isAdd = false;
     this.observationData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getObservationDetail();
  }
  saveObservation() : void {
      this.loading = true;
      this._srvService.data = this.observationData;
      if(this.isAdd){
        this.addObservation();
      } else {
        this.updateObservation();
      }
  }
  addObservation() :void { 
       this._srvService.saveObservation().subscribe(data=>{
        this.loading = false;
        this.message = "Observation "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getObservationDetail();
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
  updateObservation() :void {
     
      this._srvService.updateObservation().subscribe(data=>{
        this.loading = false;
        this.message = "Observation "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getObservationDetail();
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
      this._srvService.deleteObservation(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Observation " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getObservationDetail();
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
  deletObservation(org : Observation) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(),'OBSERVATION' );      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }

}

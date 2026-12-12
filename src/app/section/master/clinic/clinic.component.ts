import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Clinic } from '../model/clinic';
import { Organization } from '../model/organization';
import { ClinicMasterService } from '../services/clinic-master.service';
import { OrganizationMasterService } from '../services/organization-master.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-clinic',
  templateUrl: './clinic.component.html',
  styleUrls: ['./clinic.component.css']
})
export class ClinicComponent implements OnInit {
  orgData: Clinic = new Clinic(null,'','',null,'','',0,'');
  loading: boolean = false;
  listLoading: boolean = false;
  message: string = "";
  clinics: Clinic[];
  organizations: Organization[];
  selectedObject: Clinic;
  isAdd: boolean = true;
  user:any;
  constructor(private _sharedService: SharedService, private _clinicService: ClinicMasterService, private _orgService: OrganizationMasterService) { 
    this.isAdd = true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'CLINIC') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }
  
  clearData(): void {
      this.orgData.ClinicAddress="";
      this.orgData.ClinicClosingTime="";
      this.orgData.ClinicOpeningTime="";
      this.orgData.ClinicContactNo=null;
      this.orgData.ClinicId=null;
      this.orgData.ClinicName = "";
      this.orgData.OrganizationId = 0;
      this.isAdd = true;
  }
  saveClinic(): void {
      this.loading = true;
      this._clinicService.data = this.orgData;
      if(this.isAdd){
        this.addClinic();
      } else {
        this.updateClinic();
      }
  }
  addClinic(): void {
      this._clinicService.saveClinic().subscribe(data=>{
        this.loading = false;
        this.message = "Clinic "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getClinic();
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
  updateClinic():void {
    
      this._clinicService.updateClinic().subscribe(data=>{
        this.loading = false;
        this.message = "Clinic "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getClinic();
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
  delete(): void {
      this.listLoading = true;
      this._clinicService.deleteClinic( this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Clinic " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getClinic();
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
  cancelData(): void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true, "Cancel", ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(),'CLINIC' );
     }
  }
  deleteClinic(org: Clinic):void {
     this.selectedObject = org;
     this._sharedService.emitDialog(true, "Delete", ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(),'CLINIC' );   
  }
  editClinic(orgEditObject: Clinic): void {
     this.isAdd = false;
     this.orgData = Object.assign(Object.create(orgEditObject), orgEditObject);
  }
  getClinic(): void {
      this.listLoading = true;
      this._clinicService.getClinic().subscribe(data=>{
        this.listLoading = false;
        this.clinics  = data;
      },
      error => {
          this.listLoading = false;
          this.message = error.data;
      });
  }
   getOrganization(): void {
      this.listLoading = true;
      this._orgService.getOrganization().subscribe(data => {
        this.organizations  = data;
      },
      error => {
          this.message = error.data;
      });
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getClinic();
    this.getOrganization();
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }
}

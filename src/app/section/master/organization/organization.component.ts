import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Organization } from '../model/organization';
import { OrganizationMasterService } from '../services/organization-master.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-organization',
  templateUrl: './organization.component.html',
  styleUrls: ['./organization.component.css']
})
export class OrganizationComponent implements OnInit {
  orgData : Organization = new Organization(null,'','',null);
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  organizations : Organization[];
  selectedObject : Organization;
  isAdd : boolean = true;
  user:any;
  constructor(private _sharedService: SharedService, private _orgService : OrganizationMasterService) { 
    this.isAdd = true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'ORGANIZATION') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }
  
  clearData() : void {
      this.orgData.OrgAddress="";
      this.orgData.OrgContactNo=null;
      this.orgData.OrgId=null;
      this.orgData.OrgName = "";
      this.isAdd = true;
  }
  saveOrganization() : void {
      this.loading = true;
      this._orgService.data = this.orgData;
      if(this.isAdd){
        this.addOrganization();
      } else {
        this.updateOrganization();
      }
  }
  addOrganization() :void {    
      this._orgService.saveOrganization().subscribe(data=>{
        this.loading = false;
        this.message = "Organization "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getOrganizatios();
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
  updateOrganization() :void {
    this.loading = true;
      this._orgService.updateOrganization().subscribe(data=>{
        this.loading = false;
        this.message = "Organization "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getOrganizatios();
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
      this._orgService.deleteOrganization( this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Organization " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getOrganizatios();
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
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString() ,'ORGANIZATION');
     }
       
  }
  deletOrganization(org : Organization) :void {
     this.selectedObject = org;
     this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(),'ORGANIZATION' );   
  }
  editOrganization(orgEditObject : Organization) : void {
     this.isAdd = false;
     this.orgData = Object.assign(Object.create(orgEditObject), orgEditObject);
  }
  getOrganizatios() : void {
      this.listLoading = true;
      this._orgService.getOrganization().subscribe(data=>{
        this.listLoading = false;
        this.organizations  = data;
      },
      error=>{
          this.listLoading = false;
          this.message = error.data;
      });
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getOrganizatios();
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }
   
}

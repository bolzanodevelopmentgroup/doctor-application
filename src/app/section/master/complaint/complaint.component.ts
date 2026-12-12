import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Complaint } from '../model/complaint';
import { ComplaintService } from '../services/complaint.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-complaint',
  templateUrl: './complaint.component.html',
  styleUrls: ['./complaint.component.css']
})
export class ComplaintComponent implements OnInit {

  complaintData : Complaint = new Complaint(null,'');
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  complaints : Complaint[];
  selectedObject : Complaint;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : ComplaintService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'COMPLAINT') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

 
  getComplaintDetail() : void {
     this.listLoading = true;
     this._srvService.getComplaints().subscribe(
       data=>{
           this.listLoading = false;
           this.complaints  = data;
       },
       error=>{
           this.listLoading = false;
       }
     );
  }
  clearData() : void {
        this.complaintData.ChiefComplaintId= null;
        this.complaintData.ChiefComplaintDetail="";
        this.isAdd= true;
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(),'COMPLAINT' );
     }
       
  }
  editComplaint(srvEditObject : Complaint) : void {
     this.isAdd = false;
     this.complaintData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getComplaintDetail();
  }
  saveComplaint() : void {
      this.loading = true;
      this._srvService.data = this.complaintData;
      if(this.isAdd){
        this.addComplaint();
      } else {
        this.updateComplaint();
      }
  }
  addComplaint() :void { 
       this._srvService.saveComplaint().subscribe(data=>{
        this.loading = false;
        this.message = "Complaint "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getComplaintDetail();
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
  updateComplaint() :void {
     
      this._srvService.updateComplaint().subscribe(data=>{
        this.loading = false;
        this.message = "Complaint "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getComplaintDetail();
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
      this._srvService.deleteComplaint(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Complaint " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getComplaintDetail();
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
  deletComplaint(org : Complaint) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(),'COMPLAINT' );      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }

}

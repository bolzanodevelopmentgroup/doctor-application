import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { User } from '../model/user';
import { UserService } from '../service/user.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-view-users',
  templateUrl: './view-users.component.html',
  styleUrls: ['./view-users.component.css']
})
export class ViewUsersComponent implements OnInit {

   usrData : User = new User(0,'','','',0);
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  Users : User[] = [];
  selectedObject : User | null = null;
  isAdd : boolean = true;
  user: any = null;
  constructor(private _sharedService: SharedService, private _usrService : UserService) { 
    
    this.isAdd = true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString() && text.Page==="USER") {
              this.selectedObject = text.Data;
                this.delete();
            } else {
                this.clearData();
            }
        });
  }
  
  clearData() : void {
      this.usrData.UserName="";
      this.usrData.UserPassword="";
      this.usrData.UserRoleId=0;
      this.usrData.UserRole = "";
      this.isAdd = true;
  }
  saveUser() : void {
      this.loading = true;
      this._usrService.data = this.usrData;
      if(this.isAdd){
        this.addUser();
      } else {
        this.updateUser();
      }
  }
  addUser() :void {    
      this._usrService.saveUser().subscribe(data=>{
        this.loading = false;
        this.message = "User "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getUsers();
      },
      error=>{
          this.loading = false;
          this.message = error.data;
      });
  } 
  updateUser() :void {
    this.loading = true;
      this._usrService.updateUser().subscribe(data=>{
        this.loading = false;
        this.message = "User "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getUsers();
      },
      error=>{
          this.loading = false;
          this.message = error.data;
      });
  } 
  delete() : void {
      this.loading = true;
      if (!this.selectedObject) return;
      this._usrService.deleteUser(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "User " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getUsers();
      },
      error=>{
          this.loading = false;
          this.message = error.data;
      });
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(),"USER" );
     }
       
  }
  deleteUser(usr : User) :void {
     this.selectedObject = usr;
     this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(), true, DialogAction.DELETE.toString(), "USER",this.selectedObject );   
  }
  editUser(orgEditObject : User) : void {
     this.isAdd = false;
     this.usrData = Object.assign(Object.create(orgEditObject), orgEditObject);
  }
  getUsers() : void {
      this.loading = true;
      this._usrService.getUsers().subscribe(data=>{
        this.loading = false;
        this.Users  = data;
      },
      error=>{
          this.loading = false;
          this.message = error.data;
      });
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User") || '{}');
    this.getUsers();
  }
 ngAfterViewChecked() {
    this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
    this._sharedService.emitChange(true);
  }
  bookAppointment(usr : User) {
    this._sharedService.overlay( {'module' :'USER','type' : 'Appointment','isShow' : true,'data' : usr, 'secondData' : null});
  }
  get specializationCount(): number {
    if (!this.Users) return 0;
    const values = this.Users.map((usr: any) => usr.SpecializationText).filter((value: string) => !!value);
    return Array.from(new Set(values)).length;
  }
}

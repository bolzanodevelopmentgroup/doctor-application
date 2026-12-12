import { Component, OnInit } from '@angular/core';
import {Router } from '@angular/router';
import { SharedService } from '../../../component/shared/shared.service';
import { ActivatedRoute } from '@angular/router';
import { UserDetail, UserClinic } from '../model/user-detail';
import {User} from '../model/user';
import { UserService } from '../service/user.service';
import { Role } from '../../master/model/role';
import { Organization } from '../../master/model/organization';
import { Specialize } from '../../master/model/specialize';
import { Clinic } from '../../master/model/clinic';
import { RoleMasterService } from '../../master/services/role-master.service';
import { SpecializeMasterService } from '../../master/services/specialize-master.service';
import { ClinicMasterService } from '../../master/services/clinic-master.service';
import { OrganizationMasterService } from '../../master/services/organization-master.service'
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
import { ColorPickerService, Cmyk } from 'ngx-color-picker';
@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.css']
})
export class CreateUserComponent implements OnInit {
  usrData : UserDetail = new UserDetail(null,'','','','',null,'','','',null,'','','','','','',null,'','Dr.',null,'',null,'#2883e9');
  loading : boolean = false;
  filesData: any[];
  text : string;
  profilePic : any;
  userClinic : UserClinic;
  listLoading : boolean = false;
  message : string = "";
  UserDetails : UserDetail[];
  organizations : Organization[];
  clinics : Clinic[];
  selectedObject : UserDetail;
  isAdd : boolean = true;
  roleList : Role[];
  Users : UserDetail[];
  specializeList : Specialize[];
  clinicData : string[];
  dopdownData : any;
  private sub: any;
  public toggle: boolean = false;

  public rgbaText: string = 'rgba(165, 26, 214, 0.2)';

  public arrayColors: any = {
    color1: '#2883e9',
    color2: '#e920e9',
    color3: 'rgb(255,245,0)',
    color4: 'rgb(236,64,64)',
    color5: 'rgba(45,208,45,1)'
  };

  
   

  public cmykColor: Cmyk = new Cmyk(0, 0, 0, 0);
  constructor(private _sharedService: SharedService, private _usrService : UserService, public roleSrv : RoleMasterService, public specSrv : SpecializeMasterService, public orgSrv : OrganizationMasterService, public clnSrv : ClinicMasterService, private route :ActivatedRoute, private cpService: ColorPickerService, private router: Router  ) { 
    this.isAdd = true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString() && text.Page === 'USER') {
                
            } else {
                this.clearData();
            }
        });
      this.dopdownData = {
        UserRoleId : '',
        SpecializationId:'',
        OrganizationId:''
      }  
  }
  getUsers(id : number) : void {
    this.loading = true;
    this._usrService.getUsersProfile(id).subscribe(data=>{
      this.loading = false;
      this.Users  = data;
      this.isAdd = false;
      if(id != undefined && id != null){
          if(data.length>0){
            this.usrData =  this.Users[0];            
            this.dopdownData.UserRoleId = this.usrData.UserRoleId;
            this.dopdownData.SpecializationId = this.usrData.SpecializationId ;
            this.dopdownData.OrganizationId = this.usrData.OrganizationId;
            this.loadClinic();
          } 
      }
    },
    error=>{
        this.loading = false;
        this.message = error.data;
    });
}
cancelData() {
  this.router.navigate(['main/user/viewuser']);
}
  clearData() : void {
      this.usrData.UserName="";
      this.usrData.UserPassword=null;
      this.usrData.UserRoleId=null;
      this.usrData.UserRole = "";
      this.usrData.SpecializationId = null;
      this.usrData.FirstName = '';
      this.usrData.LastName = ''
      this.usrData.Gender='';
      this.usrData.Email='';
      this.usrData.ContactNo = null;
      this.usrData.Type = 'Mr.';
      this.usrData.UserRePassword = '';
      this.usrData.LinkedInProfile= '';
      this.usrData.FacebookProfile = '';
      this.usrData.OrganizationId = null;
      this.usrData.UserClinic = null;
      this.clinicData = [];
      this.clinics = [];
      this.isAdd = true;
  }
  saveUser() : void {
     
      this.usrData.UserRoleId = this.dopdownData.UserRoleId;
      this.usrData.SpecializationId = this.dopdownData.SpecializationId;
      this.usrData.OrganizationId = this.dopdownData.OrganizationId;
      this._usrService.data = this.usrData;
      if(this.usrData.UserPassword){
        if(this.usrData.UserPassword !== this.usrData.UserRePassword)
        {
          alert("Password and Confirm password should be same!");
          return;
        }
      }
      if(this.isAdd){
        if (this.usrData.UserPassword.replace(/\s/g, "") == "") {
          alert("Please enter password!");
          return;
        }
        var passw = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,20}$/;
        if (!this.usrData.UserPassword.match(passw)) {
            alert("Password should be at least 6 digit which contain at least one numeric digit, one uppercase and one lowercase letter!");
            return;
        }
        this.loading = true;
        this.addUser();
      } else {
        this.loading = true;
        this.updateUser();
      }
  }
  addUser() :void {   
    this.loading = true; 
     this.usrData.UserClinic = [];
     for(let i=0; i<this.clinicData.length;i++){
      this.userClinic = new UserClinic(null,parseInt(this.clinicData[i]),null,'')
      this.usrData.UserClinic.push(this.userClinic);
     }
      this._usrService.saveUser().subscribe(data=>{
        this.loading = false;
        this.message = "User "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.updateProfilePic(data.UserId);
      },
      error=>{
          this.loading = false;
        
          if(JSON.parse(error._body).Message===undefined){
            this.message = error._body;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
      });
  } 
  loadClinic() {
    if(this.dopdownData.OrganizationId == ''){
      this.clinics = [];
    }
     this.clnSrv.getClinicForOrganization(this.dopdownData.OrganizationId).subscribe(data=>{
      this.clinics  = data;
      this.clinicData= [];
      if(this.sub != null && this.usrData.UserClinic != null) {
        for(let i=0;i<this.usrData.UserClinic.length;i++){
          this.clinicData.push(this.usrData.UserClinic[i].AssociateClinicId.toString());
        }
          
      }
    },
    error=>{
      if(error.data.Message===undefined){
        this.message = error.data;
      } else {
        this.message = error.data.Message;
      }
       
    });
  }
  onChange(event: EventTarget) {
    let eventObj: MSInputMethodContext = <MSInputMethodContext> event;
    let target: HTMLInputElement = <HTMLInputElement> eventObj.target;
    let files: FileList = target.files;
    this.profilePic = files[0];
    this.text = files[0].name;
    
  }
  updateProfilePic(id : number) {
    this._usrService.data.UserId = id;
    this.filesData = [];

    this.filesData.push(this.profilePic );
    this._usrService.profilePic = this.filesData;
    this._usrService.saveUserProfile().subscribe(data=>{
      this.loading = false;
      this.profilePic = null;
      this.text = '';
    },
    error=>{
        this.loading = false;
        if(JSON.parse(error._body).Message===undefined){
          this.message = error._body;
        } else {
          this.message = JSON.parse(error._body).Message;
        }
      
    });
  }
  updateUser() :void {
    this.loading = true;
    this.usrData.UserClinic = [];
    for(let i=0; i<this.clinicData.length;i++){
     this.userClinic = new UserClinic(null,parseInt(this.clinicData[i]),null,'')
     this.usrData.UserClinic.push(this.userClinic);
    }
    this._usrService.data = this.usrData;
      this._usrService.updateUser().subscribe(data=>{
        this.loading = false;
        this.message = "User "+ ActionMessage.UPDATESUCCESS.toString();
        
        this.clearData();
         this.isAdd=true;
      },
      error=>{
          this.loading = false;
          if(JSON.parse(error._body).Message===undefined){
            this.message = error._body;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
      });
      if(this.profilePic != undefined) {
        this.updateProfilePic(this.usrData.UserId);
      }
      
  }
  getRole() {
     this.listLoading = true;
      this.roleSrv.getRoles().subscribe(data=>{
        this.roleList   = data;
      },
      error=>{
          this.message = error.data;
      });
  }

  getSpecialization() {
     this.listLoading = true;
      this.specSrv.getSpecializes().subscribe(data=>{
        this.specializeList  = data;
      },
      error=>{
          this.message = error.data;
      });
  }
  getOrganization() : void {
    this.listLoading = true;
    this.orgSrv.getOrganization().subscribe(data=>{
      this.organizations  = data;
      this.usrData.OrganizationId = this.organizations[0].OrgId;
    },
    error=>{
        this.message = error.data;
    });
  }
  
  ngOnInit() {
    this.getRole();
    this.getSpecialization();
    this.getOrganization();
   // this.usrData = null;
    var id : number;
    this.sub = this.route.params.subscribe(params => {     
      if(params.hasOwnProperty('id')) {
        id = +params['id']; 
        this.getUsers(id);
      }
       
   
         
   });
    
  }
 ngAfterViewChecked() {
    this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
    this._sharedService.emitChange(true);
  }
}

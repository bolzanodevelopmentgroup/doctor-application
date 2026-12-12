import { Component, OnInit, Input, Output, OnChanges, EventEmitter,Injectable,ChangeDetectionStrategy  } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { MedicalHistory } from '../../master/model/medical-history' ;
import { Patient } from '../model/patient';
import { PatientService } from '../service/patient-service.service';
import { MedicalHistoryService } from '../../master/services/medical-history.service'; 
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
import { IMyDpOptions, IMyDateModel } from 'mydatepicker';

@Component({
  selector: 'app-edit-patient',
  templateUrl: './edit-patient.component.html',
  styleUrls: ['./edit-patient.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditPatientComponent implements OnInit {
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  selectedObject : Patient;
  isAdd : boolean = true;
  history : MedicalHistory[];
  filesData : any[];
  profilePic : any;
  text : string;
  @Input() dob:{};
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() visibleSave: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() editDialogVisible : boolean = false;
  @Input() patient : Patient ;
  @Input() medical : MedicalHistory ;
  isErrorMessage : boolean = false;
  isSuccessMessage : boolean = false;
  myDatePickerOptions: IMyDpOptions = {
    // other options...
  dateFormat: 'dd/mm/yyyy',
};
  constructor(public _sharedService: SharedService, public _ptService : PatientService, public _hsSrv : MedicalHistoryService) {

  }

  loadHistory() {
    this._hsSrv.getMedicalHistory().subscribe(data=>{
     this.history  = data;
   },
   error=>{
       this.message = error.data;
   });
 }
   ngOnInit() {
     this.loadHistory();
   }
  assignPatientData(objPatient : Patient) {
    this.patient = objPatient;
    if(this.patient.PatientDOB !== null && this.patient.PatientDOB !== "") {
      let db = this.patient.PatientDOB.split('-');
      this.dob =  { date: { year: parseInt(db[2]), month: parseInt(db[1]), day: parseInt(db[0]) } };    
    }
   
  }
  getPatients() : void {
    this.loading = true;
    this._ptService.getPatients().subscribe(data=>{
        sessionStorage.setItem("data",JSON.stringify(data) );
     
    },
    error=>{
      this.isErrorMessage  = false;
      this.isSuccessMessage  = false;   
      this.message = '';
      this.editDialogVisible = false;   
      this.visibleSave.emit(this.editDialogVisible);
    });
  }
  onDateChanged(event: IMyDateModel) {
    //debugger;
    
    if(event.date != null && event.date.year != 0) {
      this.patient.PatientDOB= event.date.year + '-' + event.date.month + '-'+ event.date.day;
      var date1 = this.patient.PatientDOB;
      let dt = new Date();       
      let date2 = dt.getFullYear()+"-"+(dt.getMonth() + 1)+"-" + dt.getDate();
      
        let dateParts1 = date1.split('-');
        let dateParts2 = date2.split('-');
        let  d1 : any = new Date(parseInt(dateParts1[0]), parseInt(dateParts1[1])-1, parseInt(dateParts1[2]))
        let d2 : any = new Date(parseInt(dateParts2[0]), parseInt(dateParts2[1])-1, parseInt(dateParts2[2]))
    
      this.patient.PatientAge= new Date(d2 - d1).getFullYear() - new Date(0).getFullYear();
    }
    else {
      //this.message = 'Please select appointment date!'; 
      //this.isErrorMessage = true;
      return;
    }
  }
  hideMessage() : void {
    
       if(this.isSuccessMessage) {
        setTimeout(() => {
          this.isErrorMessage  = false;
          this.isSuccessMessage  = false;   
          this.message = '';
          this.editDialogVisible = false;   
          this.visibleSave.emit(this.editDialogVisible);
        }, 1000);
          //this.getPatients();
       }
    let cl = document.getElementsByClassName("modal-backdrop");
    if(cl != null && cl!= undefined) {
      (cl[0] as HTMLElement).style.display = "none";
    }
  }
  onChange(event: EventTarget) {
    let eventObj: MSInputMethodContext = <MSInputMethodContext> event;
    let target: HTMLInputElement = <HTMLInputElement> eventObj.target;
    let files: FileList = target.files;
    this.profilePic = files[0];
    this.text = files[0].name;
    
  }
  updatePatient() {
    this.loading = true; 
    this.isErrorMessage  = false;
    this.isSuccessMessage  = false;   
     this._ptService.data = this.patient;
     debugger;
    this._ptService.updatePatient().subscribe(data=>{
      this._ptService.data.PatientId = this.patient.PatientId;
      this.filesData = [];
      if(this.profilePic != undefined && this.profilePic != null) {
        this.filesData.push(this.profilePic );
        this._ptService.profilePic = this.filesData;
        this._ptService.savePatientProfile().subscribe(data=>{
          this.loading = false;
          this.message = "Patient "+ ActionMessage.UPDATESUCCESS.toString();
          this.isSuccessMessage  =true;
          this.hideMessage() ;
        },
        error=>{
            this.loading = false;
            this.message = "Patient "+ ActionMessage.UPDATESUCCESS.toString();
            this.isSuccessMessage  =true;
            this.hideMessage() ;
        });
      } else {
        this.loading = false;
        this.message = "Patient "+ ActionMessage.UPDATESUCCESS.toString();
        this.isSuccessMessage  =true;
        this.hideMessage() ;
      }
      
    },
    error=>{
        this.loading = false;
        this.message = error._body;
        this.isErrorMessage  =true;
        this.hideMessage() ;
    });
    
    
  }
  close() {   
    this.editDialogVisible = false;   
    this.visibleChange.emit(this.editDialogVisible);
  }
}
@Injectable()
export class EditPatientForDialogComponent extends EditPatientComponent {
  constructor(public _sharedService: SharedService,public  _ptService : PatientService,public  _hsSrv : MedicalHistoryService) { 
  super(_sharedService, _ptService,_hsSrv );
    
  }
  ngOnInit() { }
  updatePatient() {
     super.updatePatient();
  }
  close() { 
    super.close();
  }
}
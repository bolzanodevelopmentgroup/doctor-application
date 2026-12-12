import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';
import { SharedService } from '../../../../component/shared/shared.service';
import { AppointmentService } from '../../../appointment/service/appointment.service';
import { PrescriptionService } from '../../service/prescription.service';
import { Patient} from '../../model/patient';
import { Prescription} from '../../model/prescription';
import { Appointment } from '../../../appointment/model/appointment';
import { PatientService } from '../../service/patient-service.service';
import { DialogAction, ActionMessage } from '../../../../shared/enum/dialog-action.enum';
import { DrugServiceService } from '../../../master/services/drug-service.service';
import { Drug } from '../../../master/model/drug';
@Component({
  selector: 'app-prescription',
  templateUrl: './prescription.component.html',
  styleUrls: ['./prescription.component.css'] 
})
export class PrescriptionComponent implements OnInit {
  @Input() patient : Patient ;
  isAdd : boolean = false;
  isEdit: boolean = false;
  isErrorMessage : boolean = false;
  isDrugErrorMessage : boolean = false;
  isSuccessMessage : boolean = false;
  isDrugSuccessMessage : boolean = false;
  selectedOption : string = 'CMP';
  patientInfo : Patient;
  Aloading : boolean = false;
  message : string;
  appointments : Appointment[];
  selectedAppointment : Appointment;
  appdata : string = null;
  prescriptionData : Prescription;
  prescriptionList : Prescription[];
  searchOption : string = '';
  prescription:any[];
  isMasterAdd: boolean = false;
  masterText:string = '';
  drugsList:any[];
  files : any[];
  drugStrength : string ='';
  drugNote : string = '';
  user:any;
  drugloading: boolean = false;
  constructor(private _sharedService: SharedService, private _usrService : PatientService,
    private _prvSrv :  PrescriptionService, private _drugSrv : DrugServiceService) {
      _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'PRESCRIPTION') {
               this.deletePrescription(text.Data);
            } 
            if(text.Action===DialogAction.COPY.toString()  && text.Page === 'PRESCRIPTIONCOPY') {
              this.copyPrescription(text.Data);
           }  
        });
         this._usrService.text$.subscribe(data=>{
          this.appointments = data;
          if(this.appointments.length>0){
            this.selectedAppointment = this.appointments[0];
            this.appdata = this.appointments[0].AppointmentId.toString();
          }
         
         
        })
     }



  onChange(event: EventTarget, index: number) {
    let eventObj: MSInputMethodContext = <MSInputMethodContext> event;
    let target: HTMLInputElement = <HTMLInputElement> eventObj.target;
    let files: FileList = target.files;
    this.files[index].file = files[0];
    this.files[index].text = files[0].name;
    
  }
  addClinicalNotes() {
    this.Aloading = true;;
    //if(this.appdata===null ) {
      for(let x of this.prescription){
        
         x.AppointmentId = this.appdata;
         let data = this.appointments.filter(x=>x.AppointmentId == parseInt(this.appdata))
         if(data !== undefined && data.length>0) {
          x.AppointmentDay = data[0].AppointmentDay;
          x.AppointmentTime = data[0].AppointmentTime;
         } else {

         }
         
      }
    //}
    this._prvSrv.data = this.prescription;
    
    if(this._prvSrv.data.length>0) {
        this._prvSrv.savePrescription().subscribe(data=>{
          this.message = "Prescription saved successfully";
          this.isSuccessMessage = true;
          this.Aloading = false;
          this.hideMessage();
          this.cancelOperation() ;
          this.getPrescriptions();
      },
      error=>{
        this.message = error.data;
        this.isErrorMessage = true;
        this.Aloading = false;
        this.hideMessage();
        
      });
    }

    
  }

  addPrescriptionMaster() {

  }

  copyPrescriptionData(data : any) {
    
    if(this.appdata!== undefined && this.appdata!= null && this.appdata !== "null" ) {
          this.prescriptionData = data.PrescriptionList[0];
          if(parseInt(this.appdata) !== this.prescriptionData.AppointmentId) {
            this._sharedService.emitDialog(true, "Copy", ActionMessage.COPY.toString(),true,DialogAction.COPY.toString(), 'PRESCRIPTIONCOPY',this.prescriptionData );   

          } else {
            this.message = "Prescription is already exist for this date!";
            this.isSuccessMessage = false;
            this.isErrorMessage = true;
            
            this.Aloading = false;
            this.hideMessage();
          }
      
    } else {
      this.message = "Please slect appointment date to be copy!";
      this.isSuccessMessage = false;
      this.isErrorMessage = true;
      
      this.Aloading = false;
      this.hideMessage();
    }
  }

  saveClinicalNotes() : void {
    this.Aloading = true;
  
      this.addClinicalNotes();
    
  }

  cancelOperation() : void {
    this.isAdd = false;
    this.isEdit = false;
    this.prescription = [];
    this.setPrescriptionData();
  }
  deletePrescriptionData(data : any) {
    this.prescriptionData = data.PrescriptionList[0];
    this._sharedService.emitDialog(true, "Delete", ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(), 'PRESCRIPTION',this.prescriptionData );      
    
  }
  deletePrescription(objPresscription : Prescription) {
    this._prvSrv.deletePrescription(objPresscription).subscribe(data=>{
        this.message = "Prescription delete successfully";
        this.isSuccessMessage = true;
        this.Aloading = false;
        this.hideMessage();
        this.cancelOperation() ;
        this.getPrescriptions();
    },
    error=>{
      this.message = error.data;
      this.isErrorMessage = true;
      this.Aloading = false;
      this.hideMessage();
      
    });
  }

  copyPrescription(objPresscription : Prescription) {
   
    var data = this.appointments.filter(x=>x.AppointmentId == parseInt(this.appdata))
    debugger;
    if(data != null && data.length>0) {
      objPresscription.AppointmentDay = data[0].AppointmentDay;
      objPresscription.AppointmentTime = data[0].AppointmentTime;
      objPresscription.PrescriptionAutoId = objPresscription.AppointmentId;
      objPresscription.AppointmentId = data[0].AppointmentId;
     
    this._prvSrv.copyPrescription(objPresscription).subscribe(data=>{
        this.message = "Prescription copied successfully";
        this.isSuccessMessage = true;
        this.Aloading = false;
        this.hideMessage();
        this.cancelOperation() ;
        this.getPrescriptions();
    },
    error=>{
      this.message = error.data;
      this.isErrorMessage = true;
      this.Aloading = false;
      this.hideMessage();
      
    });
  
    }
  }  

  editClinicalData(vitalobj : Prescription[]) {
    this.isEdit = true;
    this.prescription = JSON.parse(JSON.stringify( vitalobj));
  }

  hideMessage() : void {
    setTimeout(() => {
      this.isErrorMessage  = false;
      this.isSuccessMessage  = false;   
      this.message = '';
    }, 1000);
  }

  getDrugs() : void {
    this.drugsList = [];
    this._drugSrv.getDrugs().subscribe(data=>{
        this.drugsList = data;
    },
    error=>{
    });
  }

  getPrescriptions() : void {
    this.Aloading = true;
    this.prescriptionList = [];
    this._prvSrv.getPrescription(this.patient.PatientId).subscribe(data=>{
      this.Aloading = false;
        this.prescriptionList = data;
        this.Aloading = false;
        this.hideMessage();
    },
    error=>{
      this.Aloading = false;
    });
  }
  setPrescriptionData() {
  // this.drugs= [];
    this.prescription = [new Prescription( this.patient.PatientId,'', '',null,'Day',null, null, null, false, false,'','','',null)];
    //this.drugs.push({text : ''});
  }
  setData(text : any) {
      let emptyCount = 0;
    for(let i=0;i<this.prescription.length;i++) {
      if(this.prescription[i].DrugsName !== '') {
        emptyCount = emptyCount +1;
      }
      else {
          this.prescription[i].DrugsName = text.DrugsName;
          this.prescription[i].DrugStrength = text.DrugStrength;
          this.prescription[i].DrugInstruction = text.DrugInstruction;
          break;
      }
    }
    if(emptyCount==this.prescription.length)
    {
      let data = new Prescription( this.patient.PatientId,text.DrugsName, text.DrugStrength,null,'Day',null, null, null, false, false,text.DrugInstruction,'','',null)
      this.prescription.push(data);
    }
  }

  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getPrescriptions();
    this.getDrugs();
    this.setPrescriptionData();
  }
  ngOnChanges() {
    this.getPrescriptions();
    
  }

  
  addPrescription() {
    let data = new Prescription( this.patient.PatientId,'', '',null,'Day',null, null, null, false, false,'','','',null)
    this.prescription.push(data);
  }
  removePrescription(index : number) {
    this.prescription.splice(index,1);
    if(this.prescription.length==0) {
      this.addPrescription();
    }
  }
  trackByIndex(index: number, value: number) {
    return index;
  }
  saveMaster() {
    this.drugloading = true;
    this._drugSrv.data = new Drug(null,this.masterText,this.drugStrength,this.drugNote);
    this._drugSrv.saveDrug().subscribe(data=>{
      this.drugloading = false;
      this.isDrugSuccessMessage = true;
      this.isDrugErrorMessage = false;
      this.message ="Drug added successfully";
      this.masterText = "";
      this.drugStrength = "";
      this.drugNote = "";
      setTimeout(() => {
        this.isDrugErrorMessage  = false;
        this.isDrugSuccessMessage  = false;   
        this.message = '';
        this.isMasterAdd = false;
       
        this.Aloading = false;
        this.getDrugs();
      }, 1000);
    
    },error=>{
      this.isMasterAdd = false;
      this.drugStrength = "";
      this.drugNote = "";
      this.Aloading = false;
      this.drugloading = false;
    })
  }
  
}

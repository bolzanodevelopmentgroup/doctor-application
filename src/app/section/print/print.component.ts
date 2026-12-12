import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SharedService } from '../../component/shared/shared.service';
import { Patient, Search } from '../patient/model/patient';
import { PatientService } from '../patient/service/patient-service.service';
import { Prescription} from '../patient/model/prescription';
import { PrescriptionService } from '../patient/service/prescription.service';
import { ClinicalNotesService } from '../patient/service/clinical-notes.service';
import { DialogAction, ActionMessage } from '../../shared/enum/dialog-action.enum';

@Component({
  selector: 'app-print',
  templateUrl: './print.component.html',
  styleUrls: ['./print.component.css']
})
export class PrintComponent implements OnInit {
  loading : boolean = false;
  listLoading : boolean = false;
 
  usrData : Patient;
  message : string = "";  
  PatientsList : Patient[] ;
  prescriptionList : Prescription[];
  selectedObject : Patient;
  clinical:any[] = [];
  constructor( private _prvSrv :  PrescriptionService, private _usrService : PatientService, private route: ActivatedRoute, private _clSrv: ClinicalNotesService) { 
 
 }

  ngOnInit() {
    this.usrData = null;
    let id : number;
    let appid : number;
    this.route.params.subscribe(params => {     
      id = +params['patientid'];      
      appid = +params['appointmentid'];     
      this.getUserDetail(id, appid);
     

   });
   
  }
  getUserDetail(id : number, appid : number) : void {
    this.loading = true;
    this._usrService.getPatientDetail(id).subscribe(data=>{
     
      this.loading = false;
      this.usrData = data[0];
      this.getClinical(id, appid);
      this.getPrescriptions(id, appid);
    },
    error=>{
        this.loading = false;
        this.message = error.data;
    });
  }
  getClinical(id : number, appId : number) : void {
    
    this.prescriptionList = [];
    this._clSrv.getClinicalInstruction(id, appId).subscribe(data=>{
      
        this.clinical = data;
        
    },
    error=>{
      
    });
  }
  getPrescriptions(id : number, appId : number) : void {
    
    this.prescriptionList = [];
    this._prvSrv.getPrescriptionForAppointment(id, appId).subscribe(data=>{
      
        this.prescriptionList = data;
        setTimeout(function(){
          window.print();
        },2000)
    },
    error=>{
      
    });
  }
}

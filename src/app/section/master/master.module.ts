import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MasterRouteModule } from './master-route/master-route.module';
import { MasterOperationService } from './services/master-operation.service';
import { ClinicMasterService } from './services/clinic-master.service';
import { MedicalHistoryService } from './services/medical-history.service';
import { OrganizationMasterService } from './services/organization-master.service';
import { ServiceMasterService } from './services/service-master.service';
import { TimeslotMasterService } from './services/timeslot-master.service';
import { RoleMasterService } from './services/role-master.service';
import { SpecializeMasterService } from './services/specialize-master.service';
import { ActionServiceService } from './services/action-service.service';
import { ModuleServiceService } from './services/module-service.service';
import { ComplaintService } from './services/complaint.service';
import { DiagnoseService } from './services/diagnose.service';
import { InvestigationService } from './services/investigation.service';
import { NoteService } from './services/note.service';
import { ObservationService } from './services/observation.service';
import { ProcedureService } from './services/procedure.service';
import { DrugServiceService } from './services/drug-service.service';
import { DropdownModule } from 'ngx-dropdown';

@NgModule({
  imports: [
    CommonModule,
    MasterRouteModule
  ],
  declarations: [],
  providers : [
    MasterOperationService,ProcedureService,ObservationService,NoteService,InvestigationService,DiagnoseService,ComplaintService,SpecializeMasterService,ClinicMasterService,MedicalHistoryService,OrganizationMasterService, ServiceMasterService,TimeslotMasterService,RoleMasterService,ActionServiceService,ModuleServiceService,DrugServiceService
  ]
})
export class MasterModule { }

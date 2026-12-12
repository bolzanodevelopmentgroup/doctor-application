import { IPrescription } from '../interface/iprescription';
export class Prescription implements IPrescription {
    constructor(public PatientId : number,
        public DrugsName : string,
        public DrugStrength : string,
        public DrugDuration : number,
        public DrugRange : string,
        public DrugTime1 : number,
        public DrugTime2 : number,
        public DrugTime3: number,
        public IsBeforeMeal: boolean,
        public IsAfterMeal: boolean,
        public DrugInstruction : string,
        public AppointmentDay : string,
        public AppointmentTime : string,
        public AppointmentId: number, public PrescriptionAutoId?: number){}
}

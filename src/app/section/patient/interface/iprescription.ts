export interface IPrescription {
    PatientId : number,
    DrugsName : string,
    DrugStrength : string,
    DrugDuration : number,
    DrugRange : string,
    DrugTime1 : number,
    DrugTime2 : number,
    DrugTime3: number,
    IsBeforeMeal: boolean,
    IsAfterMeal: boolean,
    DrugInstruction : string,
    AppointmentDay : string,
    AppointmentTime : string,
    AppointmentId: number
}

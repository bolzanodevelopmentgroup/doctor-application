export interface IClinicalNotes {
    ClinicalNotesId : number,
    PatientId : number,
    ChiefComplaint : string,
    Observation : string,
    Investigation : string,
    Diagnoses : string,
    Notes : string,
    AppointmentId : number,
    EnteredBy : string,
    AppointmentDay :string,
    AppointmentTime : string
}
export interface IClinicalReport {
    ReportId : number,
    AppointmentId : number,
    PatientId : string,
    FileName : string,
    FilePath : string,
    AppointmentDay :string,
    AppointmentTime : string
}
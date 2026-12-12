import { ICommon } from './common';
export interface IClinic  {
    ClinicId : number,
    ClinicName : string,
    ClinicAddress : string,
    ClinicContactNo : number,
    ClinicOpeningTime : string,
    ClinicClosingTime : string,
    OrganizationId : number,
    OrganizationName : string
}

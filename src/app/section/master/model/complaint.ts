 import { IComplaint } from '../interface/complaint';
export class Complaint implements IComplaint{
    constructor(public ChiefComplaintId : number, public ChiefComplaintDetail : string){
    }
}

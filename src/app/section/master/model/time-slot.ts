import { ITimeSlot } from '../interface/time-slot';
export class TimeSlot implements ITimeSlot{
    constructor(public SlotId : number,public SlotDescription : string){
        
    }
}

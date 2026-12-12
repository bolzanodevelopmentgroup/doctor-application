
import { IObservation } from '../interface/obeservation';
export class Observation implements IObservation{
    constructor(public ObservationId : number, public ObservationDetail : string){
    }
}
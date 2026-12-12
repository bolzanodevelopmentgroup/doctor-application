
import { IProcedure } from '../interface/procedure';
export class Procedure implements IProcedure{
    constructor(public ProcedureId : number, public ProcedureDetail : string){
    }
}

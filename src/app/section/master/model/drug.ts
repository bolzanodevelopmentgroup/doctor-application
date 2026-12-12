import { Idrug } from '../interface/idrug';
export class Drug implements Idrug {
    constructor(public DrugsId : number, public DrugsName : string,public DrugStrength : string,public DrugInstruction : string ){

    }

}

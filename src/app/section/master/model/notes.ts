import { INotes } from '../interface/notes';
export class Notes implements INotes{
    constructor(public NotesId : number, public NotesDetail : string){
    }
}

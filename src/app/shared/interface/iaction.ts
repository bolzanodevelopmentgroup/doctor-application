import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
export interface IAction {
    save(path : string, data : any) : Observable<any>,
    update(path : string, data : any) :  Observable<any>,
    delete(path : string) : Observable<any>,
    get(path : string) : Observable<any>,
    setHeader(headerData : Array<any>) : void 
}

import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
export interface ICommon {
    data : any,
    path : string,
    header : Array<any>,
    save() : Observable<any>,
    update() : Observable<any>,
    delete() : Observable<any>,
    get() : Observable<any> 
}

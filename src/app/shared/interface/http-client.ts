import {IHeader} from './iheader'
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
export interface IHttpClient {
    getData() :  Observable<any>,
    getDataWithUrlEncode(data : string) : Observable<any>,
    postData() :  Observable<any>,
    putData() : Observable<any>,
    deleteData() : Observable<any>,
    setPath(path : string) : void,
    setHeader(header : IHeader[]) : void,
    setData(data : any) : void 
}

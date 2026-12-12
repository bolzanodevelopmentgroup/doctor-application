import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { Subject } from 'rxjs/Subject';

@Injectable()
export class SessionService {

    private emitSessionTimeout = new Subject<any>();
    changeEmitted$ = this.emitSessionTimeout.asObservable();
    emitChange(change: any) {
        this.emitSessionTimeout.next(change);
    }

}

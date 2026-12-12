import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Data } from '@angular/router';
import {Observable} from 'rxjs/Observable'
import { AuthServiceService } from '../service/auth-service.service';

@Injectable()
export class ValidateLoggOfService {

  constructor(private authService: AuthServiceService, private router: Router) { }
  canActivate(
      route: ActivatedRouteSnapshot,
      state: RouterStateSnapshot
    ): Observable<boolean>|Promise<boolean>|boolean {
         if (!this.authService.isLoggedOf()) {
            this.router.navigate(['main']);
         } 
       return true;
    }
}

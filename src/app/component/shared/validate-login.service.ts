import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Data } from '@angular/router';
import {Observable} from 'rxjs/Observable'
import { AuthServiceService } from '../service/auth-service.service';

@Injectable()
export class ValidateLoginService {

  constructor(private authService: AuthServiceService, private router: Router) {}
    canActivate(
      route: ActivatedRouteSnapshot,
      state: RouterStateSnapshot
    ): Observable<boolean>|Promise<boolean>|boolean {
     
     const requiresLogin = route.data['requiresLogin'] || false;
      if (requiresLogin) {
         if (!this.authService.isLoggedIn()) {
            //this.router.navigate(['#/login']);
            window.location.href="/#/login";
         }
        return true;
      } else {
        return true;
      }
    }

}

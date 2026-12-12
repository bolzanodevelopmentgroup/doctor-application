import { Component, OnInit } from '@angular/core';
import { UserLogin, User } from '../../component/model/user-login';
import { AuthServiceService } from '../../component/service/auth-service.service';
import { UserService } from '../user/service/user.service';
import { Router} from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['../../../assets/css/login.css', 'login.component.css']
})
export class LoginComponent implements OnInit {
  errorMsg : string = '';
  user : User = new User('','');
  authService : AuthServiceService;
  router: Router;
  loading : boolean = false;
  constructor(authorizationService : AuthServiceService, route :Router ,private _UserService: UserService ) {
    this.authService = authorizationService;
    this.router = route;
   }
  
  ngOnInit() {
    $('body').addClass("login-page authentication");
  }
  login() {
    this.loading = true;
    this.errorMsg = ""; 
    this.authService.login(this.user).subscribe(data=> {
      this.authService.setLoginDetail(data.access_token, +data.expires_in, this.user.email);
      this._UserService.getUserProfile().subscribe(data=>{
        if(data.length>0) {
        
         sessionStorage.setItem("User",JSON.stringify(data[0]));
         window.location.reload(); 
       }
      })   
     // this.router.navigate(['main']);
      this.loading = false;
     }, error=> {
      let response: any = null;
      if (error && typeof error._body === 'string') {
        try {
          response = JSON.parse(error._body);
        } catch (parseError) {
          response = null;
        }
      } else if (error && error._body && typeof error._body === 'object') {
        response = error._body;
      }
      this.errorMsg = response && response.error_description ? response.error_description :
        (error && error.status === 0 ?
          'Unable to connect to the login service. Check that the API is running.' :
          'Login failed. Please try again.');
      this.loading = false;
    });
  }
 
}

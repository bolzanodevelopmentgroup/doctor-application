import { Component, OnInit } from '@angular/core';
import { UserLogin, User } from '../../model/user-login';
import { AuthServiceService } from '../../service/auth-service.service';
import { UserService } from '../../../section/user/service/user.service';
import { Router} from '@angular/router';
@Component({
  selector: 'app-left-sidebar',
  templateUrl: './left-sidebar.component.html',
  styleUrls: ['./left-sidebar.component.css']
})
export class LeftSidebarComponent implements OnInit {
  authService : AuthServiceService;
  router: Router;
  userService : UserService;
  user : any;
  constructor(authorizationService : AuthServiceService, route :Router,private _UserService: UserService  ) {
    this.authService = authorizationService;
    this.userService = _UserService;
    this.router = route;
   }

  ngOnInit() {
      this.user = JSON.parse(sessionStorage.getItem("User"));
      if(this.user=== undefined || this.user=== null) {
          this.getUserDetail();
      }  
  }
  getUserDetail() {
    this.userService.getUserProfile().subscribe(data=>{
       if(data.length>0) {
       
        this.user = data[0];
        sessionStorage.setItem("User",JSON.stringify(data[0]));
      
        window.location.reload();
      }
      
    },error => {
       this.logout();
    })
  }
  logout() {
     if(this.authService.logout()) {
       sessionStorage.clear();
        window.location.href="/#/login";
     }
  }

}

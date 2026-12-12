
import { Injectable } from '@angular/core';
import { Action } from '../../../section/master/model/action';
import { User } from '../model/user';
import { UserDetail } from '../model/user-detail';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';
@Injectable()
export class UserService {
    http:HttpClientService;
    cookie : CookiesService;
    objAction : Action;
    data : User;
    profilePic  : any[];
    constructor(http : HttpClientService, cook : CookiesService) {
       this.http = http;
       this.cookie = cook;
       this.objAction  = new Action(this.http,  this.cookie);
    }
    saveUser() : Observable<User> {   
       this.objAction.header = null;
       this.objAction.data = this.data;
       this.objAction.path = 'api/Users/CreateUser';
       return this.objAction.save();
    }
    saveUserProfile() : Observable<UserDetail> {
      this.objAction.path = 'api/Users/UpdateUserProfilePic'; 
      this.objAction.data = this.data;
      this.objAction.files = this.profilePic;
      return this.objAction.saveDataWithFiles();
    }
    getUsers() :   Observable<User[]> {
       this.objAction.path = 'api/Users/GetUsers'
      return this.objAction.get();
    }
    getForgetPassword(data : string) :   Observable<any> {
      this.objAction.header = null;
      this.objAction.path = "api/Users/GetForgetPassword?UserMailId="+ data;
     return this.objAction.get();
   }
    getUsersList() :   Observable<UserDetail[]> {
      this.objAction.path = 'api/Users/GetUsers'
     return this.objAction.get();
   }
    getUsersDetail() :   Observable<UserDetail[]> {
      this.objAction.path = 'api/Users/GetUsers'
     return this.objAction.get();
    }
    getUsersProfile(id : number) :   Observable<UserDetail[]> {
      this.objAction.path = 'api/Users/GetUserProfileDetailByUser?UserId='+id;
     return this.objAction.get();
    }
    getUserProfile() :   Observable<UserDetail[]> {
      this.objAction.path = 'api/Users/GetUserProfileDetail';
     return this.objAction.get();
    }
    
    updateUser() : Observable<User> {   
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Users/UpdateUser'
      return this.objAction.update();
    }

    UpdateReviewStatus(data: any) : Observable<any> {   
      this.objAction.header = null;
      this.objAction.data = data;
      this.objAction.path = 'api/ClientReviewC/UpdateReviewStatus'
      return this.objAction.update();
    }
    
    deleteUser(usr : User) : Observable<User> {
      this.objAction.header = null;
      this.objAction.data = this.data;
      this.objAction.path = 'api/Users/DeleteUser?strUserId='+usr.UserId; 
      return this.objAction.delete();
   }

   getReviewByDoc(DocId: number) :   Observable<any[]> {
    this.objAction.path = 'api/ClientReview/GetClientReviewByDoc?DocId='+ DocId;
   return this.objAction.get();
  }

  getFeedback() :   Observable<any[]> {
    this.objAction.path = 'api/ClientReview/GetFeedbacks';
   return this.objAction.get();
  }

  DeleteClientReview(revid: number) : Observable<User> {
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/ClientReview/DeleteClientReview?strClientReviewId='+revid; 
    return this.objAction.delete();
 }
 DeleteFeedback(id: number) : Observable<any> {
  this.objAction.header = null;
  this.objAction.data = this.data;
  this.objAction.path = 'api/ClientReview/DeleteClientFeedback?FeedbackId='+id; 
  return this.objAction.delete();
}

UpdateFeedbackStatus(data: any) : Observable<any> {   
  this.objAction.header = null;
  this.objAction.data = data;
  this.objAction.path = 'api/ClientReview/UpdateFeedbackStatus'
  return this.objAction.update();
}

UpdateFeedback(data: any) : Observable<any> {   
  this.objAction.header = null;
  this.objAction.data = data;
  this.objAction.path = 'api/ClientReview/UpdateFeedback'
  return this.objAction.update();
}
}

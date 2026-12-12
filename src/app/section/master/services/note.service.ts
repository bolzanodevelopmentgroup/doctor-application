import { Injectable } from '@angular/core';
import { Action } from '../model/action';
import { Notes } from '../model/notes';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { HttpClientService } from '../../../shared/service/http/http-client.service';
import { CookiesService } from '../../../shared/service/cookies/cookies.service';
@Injectable()
export class NoteService {

  http:HttpClientService;
  cookie : CookiesService;
  objAction : Action;
  data : Notes;
  constructor(http : HttpClientService, cook : CookiesService) {
     this.http = http;
     this.cookie = cook;
     this.objAction  = new Action(this.http,  this.cookie);
  }
  saveNotes() : Observable<Notes> {   
     this.objAction.header = null;
     this.objAction.data = this.data;
     this.objAction.path = 'api/Notes/CreateNotes';
     return this.objAction.save();
  }
   getNotes() :   Observable<Notes[]> {
     this.objAction.path = 'api/Notes/GetNotes'
    return this.objAction.get();
  }
  updateNotes() : Observable<Notes> {   
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/Notes/UpdateNotes'
    return this.objAction.update();
  }
  deleteNotes(org : Notes) : Observable<Notes> {
    this.objAction.header = null;
    this.objAction.data = this.data;
    this.objAction.path = 'api/Notes/DeleteNotes?strNotesId=' + org.NotesId; 
    return this.objAction.delete();
 }

}

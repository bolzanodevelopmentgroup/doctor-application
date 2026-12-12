import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../component/shared/shared.service';
import { Notes } from '../model/notes';
import { NoteService } from '../services/note.service';
import { DialogAction, ActionMessage } from '../../../shared/enum/dialog-action.enum';
@Component({
  selector: 'app-note',
  templateUrl: './note.component.html',
  styleUrls: ['./note.component.css']
})
export class NoteComponent implements OnInit {

  noteData : Notes = new Notes(null,'');
  loading : boolean = false;
  listLoading : boolean = false;
  message : string = "";
  isAdd  : boolean = true;
  notes : Notes[];
  selectedObject : Notes;
  user:any;
  constructor(private _sharedService: SharedService, private _srvService : NoteService) { 
    this.isAdd= true;
     _sharedService.yesEmitted$.subscribe(
        text => {
            if(text.Action===DialogAction.DELETE.toString()  && text.Page === 'NOTE') {
                this.delete();
            } else {
                this.clearData();
            }
        });
  }

  getNotesDetail() : void {
     this.listLoading = true;
     this._srvService.getNotes().subscribe(
       data=>{
           this.listLoading = false;
           this.notes  = data;
       },
       error=>{
          this.listLoading = false;
       }
     );
  }
  clearData() : void {
        this.noteData.NotesId= null;
        this.noteData.NotesDetail="";
        this.isAdd= true;
  }
  cancelData() : void {
     if(this.isAdd) {
       this.clearData();
     } else {
       this._sharedService.emitDialog(true,"Cancel",ActionMessage.CANCEL.toString(),true, DialogAction.CANCEL.toString(),'NOTE' );
     }       
  }
  editNote(srvEditObject : Notes) : void {
     this.isAdd = false;
     this.noteData = Object.assign(Object.create(srvEditObject), srvEditObject);
  }
  ngOnInit() {
    this.user = JSON.parse(sessionStorage.getItem("User"));
    this.getNotesDetail();
  }
  saveNote() : void {
      this.loading = true;
      this._srvService.data = this.noteData;
      if(this.isAdd){
        this.addNote();
      } else {
        this.updateNote();
      }
  }
  addNote() :void { 
       this._srvService.saveNotes().subscribe(data=>{
        this.loading = false;
        this.message = "Note "+ ActionMessage.SAVESUCCESS.toString();
        this.clearData();
        this.getNotesDetail();
        this.hideMessage();
      },
      error=>{
          this.loading = false;
          if(error.data !== undefined) {
            this.message = error.data;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
          this.hideMessage();
      });
  }
  updateNote() :void {   
      this._srvService.updateNotes().subscribe(data=>{
        this.loading = false;
        this.message = "Note "+ ActionMessage.UPDATESUCCESS.toString();
        this.clearData();
        this.getNotesDetail();
        this.hideMessage();
      },
      error=>{
          this.loading = false;
          if(error.data !== undefined) {
            this.message = error.data;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
          this.hideMessage();
      });
  } 
  delete() :void {
      this.listLoading = true;
      this._srvService.deleteNotes(this.selectedObject).subscribe(data=>{
        this.listLoading = false;
        this.message = "Note " + ActionMessage.DELETESUCCESS.toString();
        this.clearData();
        this.getNotesDetail();
        this.hideMessage();
      },
      error=>{
          this.listLoading = false;
          if(error.data !== undefined) {
            this.message = error.data;
          } else {
            this.message = JSON.parse(error._body).Message;
          }
          this.hideMessage();
      });
  }
  hideMessage() : void {
    setTimeout(() => {
    
      this.message = '';
    }, 1000);
  }
  deletNote(org : Notes) :void {
    this.selectedObject = org;
    this._sharedService.emitDialog(true,"Delete",ActionMessage.DELETE.toString(),true,DialogAction.DELETE.toString(),'NOTE' );      
  }
  ngAfterViewChecked() {
     this._sharedService.emitChange(false);
  }
  ngOnDestroy() {
     this._sharedService.emitChange(true);
  }

}

import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../section/user/service/user.service';
import { SharedService } from '../../../component/shared/shared.service';
import { UserDetail } from '../model/user-detail';
import { Patient } from '../../../section/patient/model/patient';

 
@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.component.html',
  styleUrls: ['./reviews.component.css']
})
export class ReviewsComponent implements OnInit {

  type: number = 0;
  feedbacks: any = [];
  allFeedbacks: any = [];
  selectedFeedback: any = null;
  isEdit: boolean = false;
  text: string = "";

  get totalReviews(): number { return this.allFeedbacks ? this.allFeedbacks.length : 0; }
  get pendingReviews(): number { return this.allFeedbacks ? this.allFeedbacks.filter((x: { Status: number; }) => x.Status == 0).length : 0; }
  get verifiedReviews(): number { return this.allFeedbacks ? this.allFeedbacks.filter((x: { Status: number; }) => x.Status == 1).length : 0; }

  constructor(private _sharedService: SharedService, private _UserService: UserService) {}

  ngOnInit() {
    this.getFeedback(0);
  }

  ngAfterViewChecked() {
    this._sharedService.emitChange(false);
  }

  ngOnDestroy() {
    this._sharedService.emitChange(true);
  }

  getFeedback(status: number): void {
    this.type = status;
    this._UserService.getFeedback().subscribe(data => {
      this.allFeedbacks = data || [];
      if (status != 2) {
        this.feedbacks = this.allFeedbacks.filter((x: { Status: number; }) => x.Status == status);
      } else {
        this.feedbacks = this.allFeedbacks;
      }
    }, error => {});
  }

  deleteFeedback(id: number) {
    this._UserService.DeleteFeedback(id).subscribe(data => {
      this.getFeedback(this.type);
    }, error => {});
  }

  verifyFeedback(feedback: any) {
    this._UserService.UpdateFeedbackStatus(feedback).subscribe(data => {
      this.getFeedback(this.type);
    }, error => {});
  }

  EditFeedback(feedback: any) {
    this.isEdit = true;
    this.selectedFeedback = feedback;
    this.text = this.selectedFeedback.PatientMessage;
  }

  saveText() {
    const data = {'PatientMessage': this.text, 'FeedbackId': this.selectedFeedback.FeedbackId};
    this._UserService.UpdateFeedback(data).subscribe(data => {
      this.isEdit = false;
      this.getFeedback(this.type);
    }, error => {});
  }
}

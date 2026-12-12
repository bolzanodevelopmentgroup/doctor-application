import { Component, OnInit, Input, Output, EventEmitter,ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'show-task-list',
  templateUrl: './show-task-list.component.html',
  styleUrls: ['./show-task-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ShowTaskListComponent implements OnInit {
  @Input() details: any[];
  @Input() show: boolean;
  @Output() resetList: EventEmitter<boolean> = new EventEmitter<boolean>();
  constructor() { }

  ngOnInit() {
  }
  closeDetail(evt) {
    this.show = false;
    this.resetList.emit(false);
    evt.stopPropagation();
  }

}

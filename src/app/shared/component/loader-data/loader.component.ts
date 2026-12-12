import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-loader-data',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
class LoaderComponentData implements OnInit {
  @Input()
  loading: boolean = false;
  constructor() { }

  ngOnInit() {
  }

}
@Component({
  selector: 'app-loader-data',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
export class LoaderComponentMasterData  implements OnInit {
  @Input()
  loading: boolean = false;
  constructor() { }

  ngOnInit() {
  }

}
@Component({
  selector: 'app-loader-data',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
export class LoaderComponentUserData  implements OnInit {
  @Input()
  loading: boolean = false;
  constructor() { }

  ngOnInit() {
  }

}
@Component({
  selector: 'app-loader-data',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
export class LoaderComponentPatientData  implements OnInit {
  @Input()
  loading: boolean = false;
  constructor() { }

  ngOnInit() {
  }

}
/*@Component({
  selector: 'app-loader-data',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})*/
/*export class LoaderComponentReportData  implements OnInit {
  @Input()
  loading: boolean = false;
  constructor() { }

  ngOnInit() {
  }

}*/
@Component({
  selector: 'app-loader-data',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
export class LoaderComponentAppointmentData implements OnInit {
  @Input()
  loading: boolean = false;
  constructor() { }

  ngOnInit() {
  }

}
 
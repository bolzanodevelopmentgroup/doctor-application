/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { TimeslotMasterService } from './timeslot-master.service';

describe('TimeslotMasterService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TimeslotMasterService]
    });
  });

  it('should ...', inject([TimeslotMasterService], (service: TimeslotMasterService) => {
    expect(service).toBeTruthy();
  }));
});

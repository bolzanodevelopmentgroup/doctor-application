/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { ClinicMasterService } from './clinic-master.service';

describe('ClinicMasterService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ClinicMasterService]
    });
  });

  it('should ...', inject([ClinicMasterService], (service: ClinicMasterService) => {
    expect(service).toBeTruthy();
  }));
});

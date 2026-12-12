/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { PatientServiceService } from './patient-service.service';

describe('PatientServiceService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PatientServiceService]
    });
  });

  it('should ...', inject([PatientServiceService], (service: PatientServiceService) => {
    expect(service).toBeTruthy();
  }));
});

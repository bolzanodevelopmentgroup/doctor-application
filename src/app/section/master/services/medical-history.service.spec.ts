/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { MedicalHistoryService } from './medical-history.service';

describe('MedicalHistoryService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MedicalHistoryService]
    });
  });

  it('should ...', inject([MedicalHistoryService], (service: MedicalHistoryService) => {
    expect(service).toBeTruthy();
  }));
});

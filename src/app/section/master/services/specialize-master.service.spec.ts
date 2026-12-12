/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { SpecializeMasterService } from './specialize-master.service';

describe('SpecializeMasterService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SpecializeMasterService]
    });
  });

  it('should ...', inject([SpecializeMasterService], (service: SpecializeMasterService) => {
    expect(service).toBeTruthy();
  }));
});

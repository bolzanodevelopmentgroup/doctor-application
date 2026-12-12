/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { VitalSignService } from './vital-sign.service';

describe('VitalSignService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [VitalSignService]
    });
  });

  it('should ...', inject([VitalSignService], (service: VitalSignService) => {
    expect(service).toBeTruthy();
  }));
});

/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { ValidateLoggOfService } from './validate-logg-of.service';

describe('ValidateLoggOfService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ValidateLoggOfService]
    });
  });

  it('should ...', inject([ValidateLoggOfService], (service: ValidateLoggOfService) => {
    expect(service).toBeTruthy();
  }));
});

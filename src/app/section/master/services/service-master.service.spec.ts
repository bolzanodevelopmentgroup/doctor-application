/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { ServiceMasterService } from './service-master.service';

describe('ServiceMasterService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ServiceMasterService]
    });
  });

  it('should ...', inject([ServiceMasterService], (service: ServiceMasterService) => {
    expect(service).toBeTruthy();
  }));
});

/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { RoleMasterService } from './role-master.service';

describe('RoleMasterService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RoleMasterService]
    });
  });

  it('should ...', inject([RoleMasterService], (service: RoleMasterService) => {
    expect(service).toBeTruthy();
  }));
});

/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { OrganizationMasterService } from './organization-master.service';

describe('OrganizationMasterService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OrganizationMasterService]
    });
  });

  it('should ...', inject([OrganizationMasterService], (service: OrganizationMasterService) => {
    expect(service).toBeTruthy();
  }));
});

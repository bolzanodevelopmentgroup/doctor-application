/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { MasterOperationService } from './master-operation.service';

describe('MasterOperationService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MasterOperationService]
    });
  });

  it('should ...', inject([MasterOperationService], (service: MasterOperationService) => {
    expect(service).toBeTruthy();
  }));
});

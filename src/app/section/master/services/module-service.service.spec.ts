/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { ModuleServiceService } from './module-service.service';

describe('ModuleServiceService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ModuleServiceService]
    });
  });

  it('should ...', inject([ModuleServiceService], (service: ModuleServiceService) => {
    expect(service).toBeTruthy();
  }));
});

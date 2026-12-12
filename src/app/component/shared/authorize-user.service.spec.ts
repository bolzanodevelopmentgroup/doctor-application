/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { AuthorizeUserService } from './authorize-user.service';

describe('AuthorizeUserService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthorizeUserService]
    });
  });

  it('should ...', inject([AuthorizeUserService], (service: AuthorizeUserService) => {
    expect(service).toBeTruthy();
  }));
});

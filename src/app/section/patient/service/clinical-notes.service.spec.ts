/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { ClinicalNotesService } from './clinical-notes.service';

describe('ClinicalNotesService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ClinicalNotesService]
    });
  });

  it('should ...', inject([ClinicalNotesService], (service: ClinicalNotesService) => {
    expect(service).toBeTruthy();
  }));
});

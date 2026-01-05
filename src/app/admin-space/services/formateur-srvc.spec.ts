import { TestBed } from '@angular/core/testing';

import { FormateurSrvc } from './formateur-srvc';

describe('FormateurSrvc', () => {
  let service: FormateurSrvc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FormateurSrvc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

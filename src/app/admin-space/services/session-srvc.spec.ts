import { TestBed } from '@angular/core/testing';

import { SessionSrvc } from './session-srvc';

describe('SessionSrvc', () => {
  let service: SessionSrvc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SessionSrvc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

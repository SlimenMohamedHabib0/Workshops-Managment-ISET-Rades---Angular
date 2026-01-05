import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InscriptionSession } from './inscription-session';

describe('InscriptionSession', () => {
  let component: InscriptionSession;
  let fixture: ComponentFixture<InscriptionSession>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InscriptionSession]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InscriptionSession);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeanceForm } from './seance-form';

describe('SeanceForm', () => {
  let component: SeanceForm;
  let fixture: ComponentFixture<SeanceForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeanceForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeanceForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

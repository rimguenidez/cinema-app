import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeanceDetails } from './seance-details';

describe('SeanceDetails', () => {
  let component: SeanceDetails;
  let fixture: ComponentFixture<SeanceDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeanceDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeanceDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

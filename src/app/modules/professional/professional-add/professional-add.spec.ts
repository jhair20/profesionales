import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessionalAdd } from './professional-add';

describe('ProfessionalAdd', () => {
  let component: ProfessionalAdd;
  let fixture: ComponentFixture<ProfessionalAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessionalAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfessionalAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

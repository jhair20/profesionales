import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessionalList } from './professional-list';

describe('ProfessionalList', () => {
  let component: ProfessionalList;
  let fixture: ComponentFixture<ProfessionalList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessionalList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfessionalList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessionalModifica } from './professional-modifica';

describe('ProfessionalModifica', () => {
  let component: ProfessionalModifica;
  let fixture: ComponentFixture<ProfessionalModifica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessionalModifica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfessionalModifica);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarActividades } from './registrar-actividades';

describe('RegistrarActividades', () => {
  let component: RegistrarActividades;
  let fixture: ComponentFixture<RegistrarActividades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarActividades]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarActividades);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

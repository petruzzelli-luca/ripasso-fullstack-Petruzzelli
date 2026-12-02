import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DettaglioPilota } from './dettaglio-pilota';

describe('DettaglioPilota', () => {
  let component: DettaglioPilota;
  let fixture: ComponentFixture<DettaglioPilota>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DettaglioPilota],
    }).compileComponents();

    fixture = TestBed.createComponent(DettaglioPilota);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

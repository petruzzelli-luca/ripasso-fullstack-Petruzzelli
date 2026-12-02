import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ListaPiloti } from './lista-piloti';
import { PilotaService } from '../../services/pilota-service';

describe('ListaPiloti', () => {
  let component: ListaPiloti;
  let fixture: ComponentFixture<ListaPiloti>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaPiloti],
      providers: [
        provideRouter([]),
        {
          provide: PilotaService,
          useValue: {
            getPiloti: () => of([
              { id: 1, nome: 'Pilota Test', valore: 12.5, valore_crediti: 125 }
            ])
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ListaPiloti);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('renders the pilot name and credit value', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Pilota Test');
    expect(fixture.nativeElement.textContent).toContain('125');
  });
});

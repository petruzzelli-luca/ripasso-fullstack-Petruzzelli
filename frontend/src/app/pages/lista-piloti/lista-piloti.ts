import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { PilotaService } from '../../services/pilota-service';
import { Pilota } from '../../models/pilota.model';

@Component({
  selector: 'app-lista-piloti',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './lista-piloti.html'
})
export class ListaPiloti implements OnInit {
  private service = inject(PilotaService);
  piloti = signal<Pilota[]>([]);
  loading = signal(true);
  errore = signal('');

  ngOnInit() {
    this.service.getPiloti().subscribe({
      next: dati => { this.piloti.set(dati); this.loading.set(false); },
      error: err => { this.errore.set('Errore ' + err.status);
                      this.loading.set(false); }
    });
  }
}

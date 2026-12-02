import { DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Pilota } from '../../models/pilota.model';
import { PilotaService } from '../../services/pilota-service';


@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-dettaglio-pilota',
  styleUrl: './dettaglio-pilota.css',
  templateUrl: './dettaglio-pilota.html',
})

export class DettaglioPilota implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(PilotaService);
  pilota = signal<Pilota | null>(null);
  errore = signal('');

  
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getPilota(id).subscribe({
      next: p => this.pilota.set(p),
      error: e => this.errore.set(e.status === 404
                    ? 'Pilota inesistente' : 'Errore server')
    });
  }
}
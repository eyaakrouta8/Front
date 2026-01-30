import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-historique-stages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historique-stages.component.html',
  styleUrls: ['./historique-stages.component.css']
})
export class HistoriqueStagesComponent {
  stages = [
    
    {
      entreprise: 'Infor',
      stage: 'Analyste Data',
      dateDebut: '2025-07-01',
      dateFin: '2025-09-30',
      statut: 'Terminé',
      pdfCertificat: 'assets/certificats/infor.pdf'
    },

  ];
}

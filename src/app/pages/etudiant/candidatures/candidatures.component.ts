import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-candidatures',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './candidatures.component.html',
  styleUrls: ['./candidatures.component.css']
})
export class CandidaturesComponent {
  candidatures = [
    {
      entreprise: 'Tunisie Telecom',
      stage: 'Développeur Fullstack',
      date: '2026-01-15',
      statut: 'En attente',
      adresse: 'Tunis, Tunisie',
      contact: 'recrutement@tunisie-telecom.tn',
      description: 'Développement d’applications internes et support technique.',
      duree: '1 mois',
      commentaires: 'En attente de validation',
      pdfUrl: 'assets/offres/tunisie-telecom.pdf',
      showDetails: false
    },
    {
      entreprise: 'Infor',
      stage: 'Analyste Data',
      date: '2026-01-12',
      statut: 'Acceptée',
      adresse: 'Sfax, Tunisie',
      contact: 'hr@infor.com.tn',
      description: 'Analyse des données et reporting pour les projets internes.',
      duree: '1 mois',
      commentaires: 'Félicitations, vous êtes acceptée !',
      pdfUrl: 'assets/offres/infor.pdf',
      showDetails: false
    },
    {
      entreprise: 'Telnet',
      stage: 'UI/UX Designer',
      date: '2026-01-10',
      statut: 'Refusée',
      adresse: 'Tunis, Tunisie',
      contact: 'jobs@telnet.com.tn',
      description: 'Conception d’interfaces et expérience utilisateur pour applications web.',
      duree: '1 mois',
      commentaires: 'Merci pour votre candidature, non retenue cette fois.',
      pdfUrl: 'assets/offres/telnet.pdf',
      showDetails: false
    }
  ];
}


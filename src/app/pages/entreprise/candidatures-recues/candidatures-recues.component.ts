import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ لازم
import { RouterOutlet } from '@angular/router';

interface Candidature {
  nom: string;
  prenom: string;
  email: string;
  poste: string;
  date: string;
}

@Component({
  selector: 'app-candidatures-recues',
  standalone: true,
  imports: [CommonModule, RouterOutlet], // ✅ CommonModule هنا
  templateUrl: './candidatures-recues.component.html',
  styleUrls: ['./candidatures-recues.component.css']
})
export class CandidaturesRecuesComponent {

  candidatures: Candidature[] = [
    { nom: 'Akrout', prenom: 'Eya', email: 'eya@example.com', poste: 'Développeur Web', date: '2026-01-10' },
    { nom: 'Ben Ali', prenom: 'Mohamed', email: 'mohamed@example.com', poste: 'Data Analyst', date: '2026-01-12' },
    { nom: 'Trabelsi', prenom: 'Sara', email: 'sara@example.com', poste: 'Marketing', date: '2026-01-15' }
  ];

  voirDetails(c: Candidature) {
    alert(`Nom: ${c.nom}\nPrénom: ${c.prenom}\nEmail: ${c.email}\nPoste: ${c.poste}\nDate: ${c.date}`);
  }

  supprimer(c: Candidature) {
    if(confirm(`Supprimer la candidature de ${c.nom} ${c.prenom} ?`)){
      this.candidatures = this.candidatures.filter(can => can !== c);
    }
  }
}

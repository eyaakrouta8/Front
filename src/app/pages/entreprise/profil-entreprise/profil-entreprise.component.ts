import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-profil-entreprise',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './profil-entreprise.component.html',
  styleUrls: ['./profil-entreprise.component.css']
})
export class ProfilEntrepriseComponent {
  editMode = false;

  profil = {
    nom: 'Entreprise X',
    email: 'contact@entreprise.com',
    telephone: '+216 21 234 567',
    adresse: 'Tunis, Tunisie',
    specialite: 'Technologie'
  };

  constructor(private router: Router) {}

  save() {
    this.editMode = false;
    // Ici tu peux ajouter un appel API pour sauvegarder le profil
    console.log('Profil sauvegardé', this.profil);
  }
}

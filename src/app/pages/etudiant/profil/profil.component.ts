import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfilComponent {
  etudiant = {
    nom: 'Eya',
    prenom: 'Akrout',
    email: 'eya@email.com',
    telephone: '+216 00 000 000',
    specialite: 'Informatique'
  };

  editMode = false; // false = lecture, true = édition

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  saveProfil() {
    this.editMode = false;
    alert('Profil sauvegardé avec succès !');
    // ici tu peux envoyer les données à un serveur
  }
}

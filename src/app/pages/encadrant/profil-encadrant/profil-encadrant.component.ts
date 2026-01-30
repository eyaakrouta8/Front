import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profil-encadrant',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- هنا
  templateUrl: './profil-encadrant.component.html',
  styleUrls: ['./profil-encadrant.component.css']
})
export class ProfilEncadrantComponent {

  profil = {
    nom: 'Encadrant Test',
    email: 'encadrant@test.com',
    telephone: '+216 123 456 789',
    adresse: 'Tunis, Tunisie',
    specialite: 'Informatique'
  };

  editMode = false;

  toggleEdit() { this.editMode = !this.editMode; }

  save() {
    alert('Profil sauvegardé!');
    this.editMode = false;
  }
}

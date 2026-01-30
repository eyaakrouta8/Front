import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // لازم ل *ngFor و *ngIf
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

interface Offre {
  titre: string;
  description: string;
  duree: number;
  poste: string;
}

@Component({
  selector: 'app-offres-stage',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet],
  templateUrl: './offres-stage.component.html',
  styleUrls: ['./offres-stage.component.css']
})
export class OffresStageComponent {

  offres: Offre[] = [
    { titre: 'Développeur Angular', description: 'Stage sur Angular', duree: 3, poste: 'Frontend' },
    { titre: 'Data Analyst', description: 'Analyse de données', duree: 2, poste: 'Data' }
  ];

  showForm = false;
  editMode = false;
  editIndex: number | null = null;

  nouvelleOffre: Offre = { titre: '', description: '', duree: 1, poste: '' };

  ouvrirForm() {
    this.showForm = true;
    this.editMode = false;
    this.nouvelleOffre = { titre: '', description: '', duree: 1, poste: '' };
  }

  fermerForm() {
    this.showForm = false;
    this.editMode = false;
    this.editIndex = null;
    this.nouvelleOffre = { titre: '', description: '', duree: 1, poste: '' };
  }

  ajouterOuEditerOffre() {
    if (!this.nouvelleOffre.titre || !this.nouvelleOffre.description || !this.nouvelleOffre.poste || this.nouvelleOffre.duree <= 0) {
      alert('Veuillez remplir tous les champs correctement');
      return;
    }

    const offreToAdd: Offre = { ...this.nouvelleOffre };

    if (this.editMode && this.editIndex !== null) {
      this.offres[this.editIndex] = offreToAdd;
    } else {
      this.offres.push(offreToAdd);
    }

    this.fermerForm();
  }

  editOffre(offre: Offre, index: number) {
    this.nouvelleOffre = { ...offre };
    this.editMode = true;
    this.showForm = true;
    this.editIndex = index;
  }

  deleteOffre(offre: Offre) {
    if (confirm(`Supprimer l'offre "${offre.titre}" ?`)) {
      this.offres = this.offres.filter(o => o !== offre);
    }
  }
}

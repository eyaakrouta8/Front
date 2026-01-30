import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cv',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cv.component.html',
  styleUrls: ['./cv.component.css']
})
export class CvComponent {
  etudiant = {
    nom: 'Eya',
    prenom: 'Akrout',
    email: 'eya@email.com',
    specialite: 'Informatique',
    cvUrl: ''  // chemin du PDF
  };

  // stocke le fichier PDF choisi
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      // ici tu peux l'envoyer à un serveur ou juste afficher localement
      this.etudiant.cvUrl = URL.createObjectURL(file);
      alert('CV chargé avec succès !');
    } else {
      alert('Veuillez sélectionner un fichier PDF valide.');
    }
  }
}

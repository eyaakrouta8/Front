import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard-admin.component.html',
  styleUrls: ['./dashboard-admin.component.css']
})
export class DashboardAdminComponent {

  utilisateurs = [
    { id: 1, nom: 'Eya Akrout', role: 'Etudiant' },
    { id: 2, nom: 'Ali Ben Salah', role: 'Entreprise' }
  ];

  offres = [
    { id: 1, titre: 'Stage Développement Web', description: 'Frontend Angular', duree: '3 mois' },
    { id: 2, titre: 'Stage Data Science', description: 'Analyse de données', duree: '6 mois' }
  ];

  // Variables formulaire ajouter utilisateur
  nouveauNom = '';
  nouveauRole = '';

  ajouterUtilisateur() {
    if(this.nouveauNom && this.nouveauRole){
      this.utilisateurs.push({
        id: this.utilisateurs.length + 1,
        nom: this.nouveauNom,
        role: this.nouveauRole
      });
      this.nouveauNom = '';
      this.nouveauRole = '';
    }
  }

  supprimerUtilisateur(id: number){
    this.utilisateurs = this.utilisateurs.filter(u => u.id !== id);
  }

  // Retour login
  constructor(private router: Router) {}
  retourLogin() {
    this.router.navigate(['/login']);
  }
}

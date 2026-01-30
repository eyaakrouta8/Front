import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router'; // <-- Import RouterModule
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule], // <-- Ajouté RouterModule
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  nom = '';
  email = '';
  password = '';
  confirmPassword = '';
  selectedRole = '';

  constructor(private router: Router) {}

  register() {
    if (!this.nom || !this.email || !this.password || !this.confirmPassword || !this.selectedRole) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    if (this.password !== this.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }

    // Ici tu pourrais ajouter un service pour enregistrer l'utilisateur
    alert(`Compte créé pour ${this.nom} (${this.selectedRole}) !`);

    // Redirection vers login
    this.router.navigate(['/login']);
  }
}

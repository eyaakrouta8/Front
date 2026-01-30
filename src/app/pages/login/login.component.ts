import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule], // <-- Ajouté RouterModule
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';
  selectedRole = 'ETUDIANT';

  constructor(private router: Router) {}

  login() {
    if (!this.email || !this.password || !this.selectedRole) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    sessionStorage.setItem('role', this.selectedRole);

    switch (this.selectedRole) {
      case 'ETUDIANT':
        this.router.navigate(['/etudiant']);
        break;

      case 'ENTREPRISE':
        this.router.navigate(['/entreprise']);
        break;

      case 'ENCADRANT':
        this.router.navigate(['/encadrant']);
        break;

      case 'ADMIN':
        this.router.navigate(['/admin']);
        break;
    }
  }
}

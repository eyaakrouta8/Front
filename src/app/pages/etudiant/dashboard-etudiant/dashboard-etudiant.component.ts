import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-etudiant',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard-etudiant.component.html',
  styleUrls: ['./dashboard-etudiant.component.css']
})
export class DashboardEtudiantComponent {
  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('token'); // si token utilisé
    this.router.navigate(['/login']);
  }
}

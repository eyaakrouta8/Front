import { Component } from '@angular/core';
import { RouterModule, RouterOutlet, Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-encadrant',
  standalone: true,
  imports: [RouterModule], // باش ykhdem router-outlet
  templateUrl: './dashboard-encadrant.component.html',
  styleUrls: ['./dashboard-encadrant.component.css']
})
export class DashboardEncadrantComponent {

  constructor(private router: Router) {}  // <-- tawa Router معروف

  deconnexion() {
    this.router.navigate(['/login']);
  }
}

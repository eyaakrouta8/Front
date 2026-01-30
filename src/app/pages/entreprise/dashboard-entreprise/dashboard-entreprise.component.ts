import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard-entreprise',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './dashboard-entreprise.component.html',
  styleUrls: ['./dashboard-entreprise.component.css']
})
export class DashboardEntrepriseComponent {}

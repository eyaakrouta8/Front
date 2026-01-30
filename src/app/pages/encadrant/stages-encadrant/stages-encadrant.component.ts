import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stages-encadrant',
  standalone: true,
  imports: [CommonModule], // <-- هنا
  templateUrl: './stages-encadrant.component.html',
  styleUrls: ['./stages-encadrant.component.css']
})
export class StagesEncadrantComponent {

  stages = [
    { titre: 'Stage Angular', etudiant: 'Eya Akrout', date: '01/02/2026' },
    { titre: 'Stage Node.js', etudiant: 'Ali Ben', date: '15/01/2026' }
  ];

}

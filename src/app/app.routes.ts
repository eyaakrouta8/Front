import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

export const routes: Routes = [

  // LOGIN
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then(m => m.LoginComponent)
  },

  // REGISTER
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.component').then(m => m.RegisterComponent)
  },

  // ETUDIANT
  {
    path: 'etudiant',
    loadComponent: () =>
      import('./pages/etudiant/dashboard-etudiant/dashboard-etudiant.component')
        .then(m => m.DashboardEtudiantComponent),
    children: [
      { path: 'profil', loadComponent: () =>
        import('./pages/etudiant/profil/profil.component').then(m => m.ProfilComponent)
      },
      { path: 'cv', loadComponent: () =>
        import('./pages/etudiant/cv/cv.component').then(m => m.CvComponent)
      },
      { path: 'candidatures', loadComponent: () =>
        import('./pages/etudiant/candidatures/candidatures.component').then(m => m.CandidaturesComponent)
      },
      { path: 'historique', loadComponent: () =>
        import('./pages/etudiant/historique-stages/historique-stages.component').then(m => m.HistoriqueStagesComponent)
      }
    ]
  },

  // ENTREPRISE
  {
    path: 'entreprise',
    loadComponent: () =>
      import('./pages/entreprise/dashboard-entreprise/dashboard-entreprise.component')
        .then(m => m.DashboardEntrepriseComponent),
    children: [
      { path: 'profil', loadComponent: () =>
        import('./pages/entreprise/profil-entreprise/profil-entreprise.component').then(m => m.ProfilEntrepriseComponent)
      },
      { path: 'offres', loadComponent: () =>
        import('./pages/entreprise/offres-stage/offres-stage.component').then(m => m.OffresStageComponent)
      },
      { path: 'candidatures', loadComponent: () =>
        import('./pages/entreprise/candidatures-recues/candidatures-recues.component').then(m => m.CandidaturesRecuesComponent)
      }
    ]
  },

  // ENCADRANT
  {
    path: 'encadrant',
    loadComponent: () =>
      import('./pages/encadrant/dashboard-encadrant/dashboard-encadrant.component')
        .then(m => m.DashboardEncadrantComponent),
    children: [
      { path: 'profil', loadComponent: () =>
        import('./pages/encadrant/profil-encadrant/profil-encadrant.component').then(m => m.ProfilEncadrantComponent)
      },
      { path: 'stages', loadComponent: () =>
        import('./pages/encadrant/stages-encadrant/stages-encadrant.component').then(m => m.StagesEncadrantComponent)
      }
    ]
  },

  // ADMIN
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/dashboard-admin/dashboard-admin.component').then(m => m.DashboardAdminComponent)
  },

  // REDIRECTION PAR DEFAUT
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

interface AppCard {
  label: string;
  description: string;
  route: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  protected readonly apps: AppCard[] = [
    {
      label: 'Demandes de congé',
      description: 'Soumettez une demande de congé pour validation.',
      route: '/leaveRequests',
    },
    {
      label: 'Notes de frais',
      description: 'Soumettez une note de frais pour remboursement.',
      route: '/expenseReports',
    },
    {
      label: 'Salles de réunion',
      description: 'Réservez une salle de réunion pour votre équipe.',
      route: '/meetingRooms',
    },
  ];
}

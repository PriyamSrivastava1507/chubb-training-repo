import { Component, inject } from '@angular/core';
import { Auth } from '../auth'; 
import { TicketsService } from '../tickets-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {
  auth = inject(Auth);
  ticketService = inject(TicketsService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  id = this.auth.id;
  priority = 'all';
  tickets = this.ticketService.getTicketsByUser(Number(this.id()));

  constructor() {
    this.activatedRoute.queryParamMap.subscribe(params => {
      this.priority = params.get('priority') || 'all';
      this.tickets = this.ticketService.getTicketsByUserAndPriority(Number(this.id()), this.priority);
    });
  }

  handleSelect(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const priority = selectElement.value;
    this.router.navigate(['/dashboard/me/tickets'], { queryParams: { priority } });
  }
  
}

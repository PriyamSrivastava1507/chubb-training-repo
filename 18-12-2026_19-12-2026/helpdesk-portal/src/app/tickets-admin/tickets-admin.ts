import { Component, inject } from '@angular/core';
import { Auth } from '../auth';
import { TicketsService } from '../tickets-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-tickets-admin',
  styleUrl: './tickets-admin.css',
  templateUrl: './tickets-admin.html',
})
export class TicketsAdmin {
  ticketService = inject(TicketsService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  priority = 'all';
  tickets = this.ticketService.getAllTickets();

  constructor() {
    this.activatedRoute.queryParamMap.subscribe(params => {
      this.priority = params.get('priority') || 'all';
      this.tickets = this.ticketService.getTicketsByPriority(this.priority);
    });
  }

  handleSelect(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const priority = selectElement.value;
    this.router.navigate(['/dashboard/admin/tickets'], { queryParams: { priority } });
  }
}

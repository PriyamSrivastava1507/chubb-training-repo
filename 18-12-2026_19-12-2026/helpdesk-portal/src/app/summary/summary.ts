import { Component, inject } from '@angular/core';
import { Auth } from '../auth';
import { TicketsService } from '../tickets-service';

@Component({
  imports: [],
  selector: 'app-summary',
  styleUrl: './summary.css',
  templateUrl: './summary.html',
})
export class Summary {
  auth = inject(Auth);
  ticketService = inject(TicketsService);

  id = this.auth.id;
  tickets = this.ticketService.getTicketsByUser(Number(this.id()));

  totalTickets = this.tickets.length;
  openTickets = this.tickets.filter(ticket => ticket.status.toLowerCase() === 'open').length;
  closedTickets = this.tickets.filter(ticket => ticket.status.toLowerCase() === 'resolved').length;
  inProgressTickets = this.tickets.filter(ticket => ticket.status.toLowerCase() === 'in progress').length;
}

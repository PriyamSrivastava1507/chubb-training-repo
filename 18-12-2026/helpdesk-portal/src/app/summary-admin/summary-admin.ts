import { Component, inject } from '@angular/core';
import { TicketsService } from '../tickets-service';

@Component({
  imports: [],
  selector: 'app-summary-admin',
  styleUrl: './summary-admin.css',
  templateUrl: './summary-admin.html',
})
export class SummaryAdmin {
  ticketService = inject(TicketsService);
  tickets = this.ticketService.getAllTickets();

  totalTickets = this.tickets.length;
  openTickets = this.tickets.filter(ticket => ticket.status.toLowerCase() === 'open').length;
  closedTickets = this.tickets.filter(ticket => ticket.status.toLowerCase() === 'resolved').length;
  inProgressTickets = this.tickets.filter(ticket => ticket.status.toLowerCase() === 'in progress').length;
}

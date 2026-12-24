import { Service } from '@angular/core';

@Service()
export class TicketsService {
    tickets = [
  // Emily Johnson (Admin - ID: 1)
    {
        id: 101,
        issue: 'Laptop not working',
        department: 'IT',
        priority: 'High',
        status: 'Resolved',
        raisedBy: 1
    },
    {
        id: 102,
        issue: 'VPN access required',
        department: 'IT',
        priority: 'Medium',
        status: 'Open',
        raisedBy: 1
    },
    {
        id: 103,
        issue: 'Email synchronization failure',
        department: 'IT',
        priority: 'High',
        status: 'In Progress',
        raisedBy: 1
    },
    {
        id: 104,
        issue: 'Software license renewal',
        department: 'Finance',
        priority: 'Low',
        status: 'Resolved',
        raisedBy: 1
    },
    {
        id: 105,
        issue: 'Employee onboarding access',
        department: 'HR',
        priority: 'Medium',
        status: 'Open',
        raisedBy: 1
    },

    // Michael Williams (Admin - ID: 2)
    {
        id: 106,
        issue: 'Printer not responding',
        department: 'HR',
        priority: 'Medium',
        status: 'Open',
        raisedBy: 2
    },
    {
        id: 107,
        issue: 'Database connection timeout',
        department: 'IT',
        priority: 'High',
        status: 'In Progress',
        raisedBy: 2
    },
    {
        id: 108,
        issue: 'Payroll report access denied',
        department: 'Finance',
        priority: 'High',
        status: 'Resolved',
        raisedBy: 2
    },
    {
        id: 109,
        issue: 'Office Wi-Fi connectivity issue',
        department: 'IT',
        priority: 'Low',
        status: 'Open',
        raisedBy: 2
    },
    {
        id: 110,
        issue: 'Account permissions update',
        department: 'HR',
        priority: 'Medium',
        status: 'Resolved',
        raisedBy: 2
    },

    // Sophia Brown (Admin - ID: 3)
    {
        id: 111,
        issue: 'Unable to access company portal',
        department: 'IT',
        priority: 'High',
        status: 'Open',
        raisedBy: 3
    },
    {
        id: 112,
        issue: 'Forgotten email password',
        department: 'IT',
        priority: 'Low',
        status: 'Resolved',
        raisedBy: 3
    },
    {
        id: 113,
        issue: 'Salary slip download issue',
        department: 'Finance',
        priority: 'Medium',
        status: 'In Progress',
        raisedBy: 3
    },
    {
        id: 114,
        issue: 'Monitor display flickering',
        department: 'IT',
        priority: 'Medium',
        status: 'Open',
        raisedBy: 3
    },
    {
        id: 115,
        issue: 'Leave management portal error',
        department: 'HR',
        priority: 'Low',
        status: 'Resolved',
        raisedBy: 3
    },

    // Evelyn Sanchez (User - ID: 17)
    {
        id: 116,
        issue: 'VPN connection keeps disconnecting',
        department: 'IT',
        priority: 'High',
        status: 'In Progress',
        raisedBy: 17
    },
    {
        id: 117,
        issue: 'Unable to access shared folder',
        department: 'IT',
        priority: 'Medium',
        status: 'Open',
        raisedBy: 17
    },
    {
        id: 118,
        issue: 'Incorrect expense reimbursement',
        department: 'Finance',
        priority: 'High',
        status: 'Resolved',
        raisedBy: 17
    },
    {
        id: 119,
        issue: 'Keyboard malfunction',
        department: 'IT',
        priority: 'Low',
        status: 'Open',
        raisedBy: 17
    },
    {
        id: 120,
        issue: 'Attendance record correction',
        department: 'HR',
        priority: 'Medium',
        status: 'In Progress',
        raisedBy: 17
    },

    // Logan Torres (User - ID: 18)
    {
        id: 121,
        issue: 'Software installation request',
        department: 'IT',
        priority: 'Low',
        status: 'Resolved',
        raisedBy: 18
    },
    {
        id: 122,
        issue: 'Cannot connect to office network',
        department: 'IT',
        priority: 'High',
        status: 'Open',
        raisedBy: 18
    },
    {
        id: 123,
        issue: 'Tax deduction discrepancy',
        department: 'Finance',
        priority: 'Medium',
        status: 'In Progress',
        raisedBy: 18
    },
    {
        id: 124,
        issue: 'Employee ID card replacement',
        department: 'HR',
        priority: 'Low',
        status: 'Resolved',
        raisedBy: 18
    },
    {
        id: 125,
        issue: 'Video conferencing application crashing',
        department: 'IT',
        priority: 'High',
        status: 'Open',
        raisedBy: 18
    },

    // Abigail Rivera (User - ID: 19)
    {
        id: 126,
        issue: 'Email attachment upload failure',
        department: 'IT',
        priority: 'Medium',
        status: 'Open',
        raisedBy: 19
    },
    {
        id: 127,
        issue: 'Incorrect leave balance',
        department: 'HR',
        priority: 'High',
        status: 'In Progress',
        raisedBy: 19
    },
    {
        id: 128,
        issue: 'Unable to download invoice',
        department: 'Finance',
        priority: 'Low',
        status: 'Resolved',
        raisedBy: 19
    },
    {
        id: 129,
        issue: 'Desktop running very slowly',
        department: 'IT',
        priority: 'High',
        status: 'Open',
        raisedBy: 19
    },
    {
        id: 130,
        issue: 'Request for new software access',
        department: 'IT',
        priority: 'Medium',
        status: 'Resolved',
        raisedBy: 19
    },

    // Jackson Evans (User - ID: 20)
    {
        id: 131,
        issue: 'Unable to reset account password',
        department: 'IT',
        priority: 'High',
        status: 'Open',
        raisedBy: 20
    },
    {
        id: 132,
        issue: 'Printer paper jam and hardware issue',
        department: 'IT',
        priority: 'Medium',
        status: 'In Progress',
        raisedBy: 20
    },
    {
        id: 133,
        issue: 'Travel reimbursement pending',
        department: 'Finance',
        priority: 'High',
        status: 'Resolved',
        raisedBy: 20
    },
    {
        id: 134,
        issue: 'Workstation software update failure',
        department: 'IT',
        priority: 'Low',
        status: 'Open',
        raisedBy: 20
    },
    {
        id: 135,
        issue: 'Employee profile information correction',
        department: 'HR',
        priority: 'Medium',
        status: 'In Progress',
        raisedBy: 20
    },

    // Elijah Stewart (User - ID: 22)
    {
        id: 136,
        issue: 'Unable to access company email',
        department: 'IT',
        priority: 'High',
        status: 'Open',
        raisedBy: 22
    },
    {
        id: 137,
        issue: 'Request for additional cloud storage',
        department: 'IT',
        priority: 'Low',
        status: 'Resolved',
        raisedBy: 22
    },
    {
        id: 138,
        issue: 'Incorrect salary deduction',
        department: 'Finance',
        priority: 'High',
        status: 'In Progress',
        raisedBy: 22
    },
    {
        id: 139,
        issue: 'New employee access card request',
        department: 'HR',
        priority: 'Medium',
        status: 'Open',
        raisedBy: 22
    },
    {
        id: 140,
        issue: 'Application installation failure',
        department: 'IT',
        priority: 'Medium',
        status: 'Resolved',
        raisedBy: 22
    }
    ];

    getAllTickets() {
        return this.tickets;
    }

    getTicketsByUser(userId: number) {
        return this.tickets.filter(ticket => ticket.raisedBy === userId);
    }

    getTicketsByPriority(priority: string) {
        if (priority === 'all') {
            return this.tickets;
        }
        return this.tickets.filter(ticket => ticket.priority.toLowerCase() === priority.toLowerCase());
    }

    getTicketsByStatus(status: string) {
        if (status === 'all') {
            return this.tickets;
        }
        return this.tickets.filter(ticket => ticket.status.toLowerCase() === status.toLowerCase());
    }

    getTicketsByUserAndPriority(userId: number, priority: string) {
        if (priority === 'all') {
            return this.getTicketsByUser(userId);
        }
        return this.tickets.filter(ticket => ticket.raisedBy === userId && ticket.priority.toLowerCase() === priority.toLowerCase());
    }
    
    getTicketsByUserAndStatus(userId: number, status: string) {
        if (status === 'all') {
            return this.getTicketsByUser(userId);
        }
        return this.tickets.filter(ticket => ticket.raisedBy === userId && ticket.status.toLowerCase() === status.toLowerCase());
    }
}

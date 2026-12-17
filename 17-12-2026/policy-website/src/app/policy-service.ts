import { Service, signal } from '@angular/core';

export type Policy = {
    id: number;
    name: string;
    description: string;
    premium: number;
}

@Service()
export class PolicyService {
    initialPolicies = [
        {
            id: 1,
            name: 'Health Insurance',
            description: 'Covers medical expenses.',
            premium: 5000
        },
        {
            id: 2,
            name: 'Life Insurance',
            description: 'Provides financial protection for your loved ones.',
            premium: 7000
        },
        {
            id: 3,
            name: 'Auto Insurance',
            description: 'Covers damages to your vehicle.',
            premium: 6000
        },
        {
            id: 4,
            name: 'Home Insurance',
            description: 'Covers damages to your home.',
            premium: 8000
        },
        {
            id: 5,
            name: 'Travel Insurance',
            description: 'Covers unexpected events during travel.',
            premium: 3000
        }
    ];

    private __policies = signal<Policy[]>(this.initialPolicies);
    policies = this.__policies.asReadonly();

    getPolicies() {
        return this.policies();
    }

    getPolicyById(id: string | null) {
        if(id === null) {
            return undefined;
        }
        const policyId = Number(id);

        if(isNaN(policyId)) {
            return undefined;
        }

        return this.policies().find(policy => policy.id === policyId);
    }
}

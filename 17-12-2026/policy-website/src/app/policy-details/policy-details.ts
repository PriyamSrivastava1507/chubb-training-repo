import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PolicyService } from '../policy-service';

@Component({
  imports: [],
  selector: 'app-policy-details',
  styleUrl: './policy-details.css',
  templateUrl: './policy-details.html',
})
export class PolicyDetails {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  policyService = inject(PolicyService);

  policyId = this.activatedRoute.snapshot.paramMap.get('id');

  policy = this.policyService.getPolicyById(this.policyId);

  goToPolicies() {
    this.router.navigate(['/policies']);
  }
}

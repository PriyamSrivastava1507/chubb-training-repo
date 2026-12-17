import { Component, inject } from '@angular/core';
import { PolicyService } from '../policy-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-policies',
  styleUrl: './policies.css',
  templateUrl: './policies.html',
})
export class Policies {
  policyService = inject(PolicyService);

  policies = this.policyService.policies;

}

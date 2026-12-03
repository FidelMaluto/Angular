import { Injectable, inject, signal } from '@angular/core';
import { OAuthService, AuthConfig } from 'angular-oauth2-oidc';
import { auth } from './auth.config';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthgoogleService {
  private ouathService: OAuthService = inject(OAuthService);
  private router: Router = inject(Router);
  profile = signal<any>(null);

  constructor() {
    this.initConfiguration();
  }

  initConfiguration() {
    this.ouathService.configure(auth);
    this.ouathService.setupAutomaticSilentRefresh();
    this.ouathService.loadDiscoveryDocumentAndTryLogin().then(() => {
      if (this.ouathService.hasValidIdToken()) {
        this.profile.set(this.ouathService.getIdentityClaims());
      }
    });
  }

  login() {
    this.ouathService.initImplicitFlow();
  }

  logout() {
    this.ouathService.revokeTokenAndLogout();
    this.ouathService.logOut();
    this.profile.set(null);
    this.router.navigate(['']);
  }

  getLoggedProfile(){
    return this.profile();
  }
  
}

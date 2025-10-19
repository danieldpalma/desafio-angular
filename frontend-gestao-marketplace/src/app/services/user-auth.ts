import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserAuthService {
  getUserToken() {
    // TODO: Recuperar token do LocalStotage;
    return localStorage.getItem('auth-token') || '';
  }

  setUserToken(token: string) {
    localStorage.setItem('auth-token', token);
  }
}

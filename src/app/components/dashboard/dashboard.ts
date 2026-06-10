import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { firstNameSubject, changeFirstName } from '../../rxjs/auth.operator';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  firstName = signal('Guest');
  constructor(private router: Router) {
    changeFirstName();

    firstNameSubject.subscribe({
      next: (fn) => {
        this.firstName.set(fn ? fn : 'Guest');
      }
    });
  }
  ondestroy() {
    firstNameSubject.unsubscribe();
  }
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('firstName');

    this.router.navigate(['/']);
  }
}


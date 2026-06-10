import { Component, signal } from '@angular/core';
import { LoginModel } from '../../models/login.model';
import { AuthService } from '../../services/auth.service';
import { form, FormField, minLength, required } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { changeFirstName } from '../../rxjs/auth.operator';

@Component({
  selector: 'app-login',
  imports: [FormField, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginModel = signal(new LoginModel());
  progress = signal(false);
  constructor(private authService: AuthService, private router: Router) {

  }
  loginForm = form(this.loginModel, (path) => {
    required(path.username, { message: "Username is required" });
    minLength(path.username, 4, { message: "Username must be at least 4 characters long" });
    required(path.password, { message: "Password is required" });

  });
  handleLoginClick() {
    if (this.loginForm().invalid()) {
      alert("Please fix the errors in the form before submitting.");
      return;
    }
    this.progress.set(true);
    this.authService.loginApiCall(this.loginModel()).subscribe(
      {
        next: (response: any) => {
          console.log("Login successful", response);
          changeFirstName();
          alert("Login successful!")
          this.progress.set(false);
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          console.error("Login failed", error);
          alert("Login failed. Please try again.");
          this.progress.set(false);
        }
      }
    )
  }
}

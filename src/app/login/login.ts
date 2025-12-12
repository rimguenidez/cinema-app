import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';          // <-- ajouter ceci
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],                 // <-- ajouter NgIf ici
  providers: [AuthService],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  username: string = '';
  password: string = '';
  message: string = '';

  constructor(private authService: AuthService) {}

  submit() {
    this.authService.login({ username: this.username, password: this.password })
      .subscribe({
        next: (res: any) => this.message = `Bienvenue ${this.username} !`,
        error: () => this.message = 'Erreur : nom d’utilisateur ou mot de passe incorrect'
      });
  }
}

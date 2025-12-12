import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  providers: [AuthService],  
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {

  username = '';
  password = '';
  message = '';
  success = false;

  constructor(private authService: AuthService) {}

  submit() {
    this.authService.register({ username: this.username, password: this.password })
      .subscribe({
        next: (res: any) => {
          this.success = true;
          this.message = `Bravo ${this.username}, vous êtes bien enregistré !`;
          // réinitialiser les champs
          this.username = '';
          this.password = '';
        },
        error: () => {
          this.success = false;
          this.message = 'Erreur lors de l’inscription';
        }
      });
  }
}

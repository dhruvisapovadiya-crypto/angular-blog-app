import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(private router: Router) {}

  login(form: any) {

    if (!form.valid) {
      alert("Please fill all fields ");
      return;
    }

    const data = form.value;

    console.log(data);

    alert("Login Successful ");

    this.router.navigate(['/home']);
  }
}
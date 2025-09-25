import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private authService: AuthService
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', Validators.required],
    });
  }

  // Función para llenar automáticamente el username al hacer click
  onUsernameFocus(): void {
    console.log('Username clicked!');
    // Siempre llenar el campo con "usuario"
    this.form.get('email')?.setValue('usuario');
    console.log('Email set to: usuario');
  }

  // Función para llenar automáticamente la contraseña al hacer click
  onPasswordFocus(): void {
    console.log('Password clicked!');
    // Siempre llenar el campo con "miClave123"
    this.form.get('password')?.setValue('miClave123');
    console.log('Password set to: miClave123');
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }
    
    // Simular autenticación exitosa
    const mockToken = 'mock-jwt-token-' + Date.now();
    this.authService.login(mockToken);
    
    // Redirigir a /alarmas después del login
    this.router.navigate(['/alarmas']);
  }
}
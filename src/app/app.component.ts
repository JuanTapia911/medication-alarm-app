import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'Alarmas de Medicamentos';
  isAuthenticated$: Observable<boolean>;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.isAuthenticated$ = this.authService.isAuthenticated$;
    
    // Debug: mostrar estado de autenticación
    this.isAuthenticated$.subscribe(isAuth => {
      console.log('Estado de autenticación:', isAuth);
      console.log('URL actual:', this.router.url);
      console.log('Es página de login:', this.isLoginPage());
    });
  }

  isLoginPage(): boolean {
    return this.router.url === '/login' || 
           this.router.url === '/registro' || 
           this.router.url === '/recuperar' || 
           this.router.url.includes('/restablecer');
  }

  simulateLogin(): void {
    console.log('Simulando login...');
    const mockToken = 'test-token-' + Date.now();
    this.authService.login(mockToken);
  }
}
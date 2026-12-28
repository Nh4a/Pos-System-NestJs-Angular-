import { Component, inject, signal } from '@angular/core';
import { PosService } from '../../features/pos/services/pos.service';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../features/auth/auth-service';

@Component({
  selector: 'app-dashboard-layout',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.css',
})
export class DashboardLayout {
  public posService = inject(PosService);
  protected readonly title = signal('SupaPOS');
  protected authService = inject(AuthService);

  // Live Date & Time
  protected readonly currentDateStr = signal('');
  protected readonly currentTimeStr = signal('');
  private timeTimer: any;

  // Mobile navigation drawer state
  public isMobileMenuOpen = signal(false);

  ngOnInit() {
    this.updateClock();
    this.timeTimer = setInterval(() => this.updateClock(), 1000);
  }

  ngOnDestroy() {
    if (this.timeTimer) {
      clearInterval(this.timeTimer);
    }
  }

  private updateClock() {
    const now = new Date();
    // Format date: Wednesday, July 2, 2025
    this.currentDateStr.set(
      now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    );
    // Format time: 15:55:16
    this.currentTimeStr.set(
      now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    );
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }
}

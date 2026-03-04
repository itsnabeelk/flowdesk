import { Component, AfterViewInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-pre-loader',
  standalone: true,
  imports: [],
  templateUrl: './pre-loader.html',
  styleUrl: './pre-loader.css',
})
export class PreLoader implements AfterViewInit, OnDestroy {

  private timeouts: number[] = [];
  private onWindowLoad?: () => void;

  ngAfterViewInit(): void {
    // SSR guard
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const loader = document.getElementById('initial-loader') as HTMLElement | null;
    const logo1 = document.getElementById('logo1') as HTMLElement | null;
    const logo2 = document.getElementById('logo2') as HTMLElement | null;

    if (!loader) return;

    // Ensure initial states
    if (logo2) logo2.style.opacity = '0';

    // Switch logo after 500ms
    this.timeouts.push(
      window.setTimeout(() => {
        if (logo1) logo1.style.display = 'none';
        if (logo2) logo2.style.opacity = '1';
      }, 500)
    );

    // Hide loader after full load
    this.onWindowLoad = () => {
      this.timeouts.push(
        window.setTimeout(() => {
          loader.style.opacity = '0';

          this.timeouts.push(
            window.setTimeout(() => {
              loader.style.display = 'none';
            }, 300)
          );
        }, 1000)
      );
    };

    window.addEventListener('load', this.onWindowLoad, { once: true });

    // If page already loaded before listener attached
    if (document.readyState === 'complete') {
      this.onWindowLoad();
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined' && this.onWindowLoad) {
      window.removeEventListener('load', this.onWindowLoad);
    }
    if (typeof window !== 'undefined') {
      this.timeouts.forEach(t => window.clearTimeout(t));
    }
  }
}
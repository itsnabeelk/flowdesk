import { Component, AfterViewInit, OnDestroy, signal } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { PreLoader } from './pre-loader/pre-loader';

import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from "./shared/footer/footer";
import { Header } from "./shared/header/header";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PreLoader, Footer, Header],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit, OnDestroy {
  protected readonly title = signal('flow-desk');

  private lenis?: Lenis;
  private rafId = 0;
  private routeSub?: any;

  constructor(private router: Router) { }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    this.lenis = new Lenis({
      smoothWheel: true,
    });
    const raf = (time: number) => {
      this.lenis?.raf(time);
      this.rafId = window.requestAnimationFrame(raf);
    };
    this.rafId = window.requestAnimationFrame(raf);
    this.lenis.on('scroll', () => ScrollTrigger.update());
    ScrollTrigger.refresh();
    this.routeSub = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        this.lenis?.stop();
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        this.lenis?.scrollTo(0, { immediate: true, force: true });
        this.lenis?.start();
        window.setTimeout(() => {
          ScrollTrigger.refresh();
        }, 80);
      });
  }

  ngOnDestroy(): void {
    if (typeof window === 'undefined') return;
    if (this.routeSub) this.routeSub.unsubscribe?.();
    window.cancelAnimationFrame(this.rafId);
    this.lenis?.destroy();
  }
}
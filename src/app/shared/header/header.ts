// header.component.ts
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  NgZone,
  Renderer2,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header implements AfterViewInit, OnDestroy {

  @ViewChild('headerEl') headerEl!: ElementRef<HTMLElement>;
  @ViewChild('menuToggle') menuToggle!: ElementRef<HTMLElement>;
  @ViewChild('menuText') menuText!: ElementRef<HTMLElement>;
  @ViewChild('menuIcon') menuIcon!: ElementRef<HTMLElement>;
  @ViewChild('menuOverlay') menuOverlay!: ElementRef<HTMLElement>;
  @ViewChild('overlayBackdrop') overlayBackdrop!: ElementRef<HTMLElement>;
  @ViewChild('colLeft') colLeft!: ElementRef<HTMLElement>;
  @ViewChild('colCenter') colCenter!: ElementRef<HTMLElement>;
  @ViewChild('colRight') colRight!: ElementRef<HTMLElement>;
  @ViewChild('ticker') ticker!: ElementRef<HTMLElement>;
  @ViewChild('logo') logo!: ElementRef<HTMLElement>;
  @ViewChild('loginBtn') loginBtn!: ElementRef<HTMLElement>;
  @ViewChild('joinBtn') joinBtn!: ElementRef<HTMLElement>;

  isOpen = false;
  isSticky = false;
  private isBrowser = false;
  private scrollY = 0;
  private scrollHandler!: () => void;
  private tickerAnimation!: gsap.core.Tween;

  constructor(
    private zone: NgZone,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  // ==================== INIT ====================
  ngAfterViewInit(): void {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (!this.isBrowser) return;
    this.initStickyHeader();
    this.initMenuButtonHover();
    this.initButtonHovers();
    this.initTicker();
    this.initMenuLinkHovers();
    this.initDesktopNavHover();
  }
  ngOnDestroy(): void {
    this.initDesktopNavHover();
    if (!this.isBrowser) return;

    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
    }

    if (this.tickerAnimation) {
      this.tickerAnimation.kill();
    }
  }

  // ==================== STICKY HEADER ====================
  private initStickyHeader(): void {
    if (!this.isBrowser) return;

    const header = this.headerEl.nativeElement;
    const threshold = 100;

    this.scrollHandler = () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > threshold && !this.isSticky) {
        this.isSticky = true;
        this.renderer.addClass(header, 'is-sticky');
        gsap.to(header, { y: 0, duration: 0.4, ease: 'power3.out' });
      } else if (currentScroll <= threshold && this.isSticky) {
        this.isSticky = false;
        this.renderer.removeClass(header, 'is-sticky');
      }
    };

    window.addEventListener('scroll', this.scrollHandler, { passive: true });
  }

  // ==================== MENU BUTTON HOVER ====================
  private initMenuButtonHover(): void {
    if (!this.isBrowser) return;

    const btn = this.menuToggle.nativeElement;
    const text = this.menuText.nativeElement;
    const lines = this.menuIcon.nativeElement.querySelectorAll('.line');

    btn.addEventListener('mouseenter', () => {
      if (this.isOpen) return;

      gsap.to(text, { x: 5, duration: 0.3 });
      gsap.to(lines[0], { width: '60%', duration: 0.3 });
      gsap.to(lines[1], { width: '100%', duration: 0.3 });
    });

    btn.addEventListener('mouseleave', () => {
      if (this.isOpen) return;

      gsap.to(text, { x: 0, duration: 0.3 });
      gsap.to(lines, { width: '100%', duration: 0.3 });
    });
  }

  // ==================== BUTTON HOVERS ====================
  private initButtonHovers(): void {
    if (!this.isBrowser) return;

    const login = this.loginBtn.nativeElement;
    const join = this.joinBtn.nativeElement;

    login.addEventListener('mouseenter', () =>
      gsap.to(login, { scale: 1.05, duration: 0.3 })
    );

    login.addEventListener('mouseleave', () =>
      gsap.to(login, { scale: 1, duration: 0.3 })
    );

    join.addEventListener('mouseenter', () => {
      gsap.to(join, { scale: 1.05, duration: 0.3 });
      gsap.to(join.querySelector('.btn-text'), { y: -2, duration: 0.3 });
    });

    join.addEventListener('mouseleave', () => {
      gsap.to(join, { scale: 1, duration: 0.3 });
      gsap.to(join.querySelector('.btn-text'), { y: 0, duration: 0.3 });
    });
  }

  // ==================== TICKER ====================
  private initTicker(): void {
    if (!this.isBrowser) return;

    const ticker = this.ticker.nativeElement;

    this.tickerAnimation = gsap.to(ticker, {
      xPercent: -50,
      duration: 20,
      ease: 'none',
      repeat: -1
    });

    const bar = this.headerEl.nativeElement.querySelector('.announcement-bar');

    bar?.addEventListener('mouseenter', () => this.tickerAnimation.pause());
    bar?.addEventListener('mouseleave', () => this.tickerAnimation.play());
  }

  // ==================== MENU LINK HOVER ====================
  private initMenuLinkHovers(): void {
    if (!this.isBrowser) return;

    const links = this.menuOverlay.nativeElement.querySelectorAll('.menu-link');

    links.forEach(link => {
      const text = link.querySelector('.link-text');
      link.addEventListener('mouseenter', () =>
        gsap.to(text, { x: 10, duration: 0.3 })
      );
      link.addEventListener('mouseleave', () =>
        gsap.to(text, { x: 0, duration: 0.3 })
      );
    });
  }

  // ==================== TOGGLE ====================
  toggleMenu(): void {
    if (!this.isBrowser) return;
    this.isOpen ? this.closeMenu() : this.openMenu();
  }

  // ==================== OPEN ====================
  private openMenu(): void {
    this.isOpen = true;

    // lock scroll completely
    this.scrollY = window.scrollY;

    document.body.style.position = 'fixed';
    document.body.style.top = `-${this.scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';

    const btn = this.menuToggle.nativeElement;
    const backdrop = this.overlayBackdrop.nativeElement;
    const content = this.menuOverlay.nativeElement.querySelector('.menu-content');

    btn.classList.add('open');

    const lines = btn.querySelectorAll('.line');
    gsap.to(lines[0], { rotation: 45, y: 4, duration: 0.3 });
    gsap.to(lines[1], { rotation: -45, y: -4, duration: 0.3 });

    gsap.set(this.menuOverlay.nativeElement, { display: 'block' });

    gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    gsap.fromTo(content, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 });
  }

  // ==================== CLOSE ====================
  closeMenu(): void {
    if (!this.isOpen) return;

    const btn = this.menuToggle.nativeElement;
    const backdrop = this.overlayBackdrop.nativeElement;

    btn.classList.remove('open');

    const lines = btn.querySelectorAll('.line');
    gsap.to(lines, { rotation: 0, y: 0, duration: 0.3 });

    gsap.to(backdrop, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => {

        gsap.set(this.menuOverlay.nativeElement, { display: 'none' });

        // restore scroll
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';

        window.scrollTo(0, this.scrollY);

        this.isOpen = false;
      }
    });
  }

  private initDesktopNavHover(): void {
    if (!this.isBrowser) return;

    const links = this.headerEl.nativeElement.querySelectorAll('.desktop-nav a');

    links.forEach(link => {
      link.addEventListener('mouseenter', () =>
        gsap.to(link, { y: -2, duration: 0.2 })
      );
      link.addEventListener('mouseleave', () =>
        gsap.to(link, { y: 0, duration: 0.2 })
      );
    });
  }

}


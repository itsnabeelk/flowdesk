import { Component, AfterViewInit, OnInit, ElementRef, ViewChild } from '@angular/core';
import { SeoService } from '../../services/seo.service';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit, AfterViewInit {

  @ViewChild('lapVideo') lapVideo?: ElementRef<HTMLVideoElement>;

  constructor(private seo: SeoService) { }

  ngOnInit(): void {
    this.seo.updateSEO({
      title: 'FlowDesk | Smart Business Operations Platform',
      description: 'Manage assets, approvals, workflows, and teams with FlowDesk. A powerful business operations platform.',
      keywords: 'FlowDesk ERP, workflow automation, business management software',
      url: 'https://api.flowdesq.com',
      image: 'https://api.flowdesq.com/img/og/home.jpeg'
    });
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    import('bootstrap').then((bootstrap) => {
      const dropdowns = document.querySelectorAll('.dropdown-toggle');
      dropdowns.forEach(el => {
        new bootstrap.Dropdown(el);
      });
    });

    this.initVideo();
    this.initRevealType();
  }

  private initVideo(): void {
    const v = this.lapVideo?.nativeElement;
    if (!v) return;

    v.muted = true;
    v.playsInline = true;
    v.autoplay = true;
    v.loop = true;
    v.preload = 'auto';

    const tryPlay = () => {
      const p = v.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => { });
      }
    };

    if (v.readyState >= 2) {
      tryPlay();
    } else {
      v.addEventListener('canplay', tryPlay, { once: true });
      v.load();
    }
  }

  private initRevealType(): void {
    gsap.registerPlugin(ScrollTrigger);

    const splitTypes = Array.from(document.querySelectorAll<HTMLElement>('.reveal-type'));
    if (!splitTypes.length) return;

    splitTypes.forEach((el) => {

      const bg = el.dataset['bgColor'] ?? '#999';
      const fg = el.dataset['fgColor'] ?? '#111';

      const text = new SplitType(el, { types: 'words,chars' });

      gsap.set(text.words as any, {
        display: 'inline-block',
        whiteSpace: 'nowrap',
      });

      gsap.fromTo(
        text.chars as any,
        { color: bg },
        {
          color: fg,
          duration: 0.3,
          stagger: 0.02,
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            end: 'bottom 40%',
            scrub: true,
            toggleActions: 'play play reverse reverse',
          },
        }
      );
    });

    ScrollTrigger.refresh();
  }
}
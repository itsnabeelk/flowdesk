import { Component, AfterViewInit, OnInit } from '@angular/core';
import { SeoService } from '../../services/seo.service';
@Component({
  selector: 'app-features',
  standalone: true,
  imports: [],
  templateUrl: './features.html',
  styleUrl: './features.css',
})
export class Features implements OnInit, AfterViewInit {
  constructor(private seo: SeoService) { }
  ngOnInit(): void {
    this.seo.updateSEO({
      title: 'Features | FlowDesk',
      description: 'Discover FlowDesk powerful features including workflow automation, approvals, asset tracking and team management.',
      keywords: 'FlowDesk features, workflow automation, approval system, asset management software',
      url: 'https://api.flowdesq.com/features',
      image: 'https://api.flowdesq.com/img/og/features.jpeg'
    });
  }

  async ngAfterViewInit() {
    if (typeof window === 'undefined') return;
    await import('bootstrap');
  }
}
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [],
  templateUrl: './pricing.html',
  styleUrl: './pricing.css',
})
export class Pricing implements OnInit, AfterViewInit {

  constructor(private seo: SeoService) { }

  ngOnInit(): void {
    this.seo.updateSEO({
      title: 'Pricing | FlowDesk',
      description: 'Explore flexible FlowDesk pricing plans for teams and businesses. Choose the right workflow automation solution for your organization.',
      keywords: 'FlowDesk pricing, workflow automation pricing, business management software cost',
      url: 'https://api.flowdesq.com/pricing',
      image: 'https://api.flowdesq.com/img/og/price.jpeg'
    });
  }

  async ngAfterViewInit() {
    if (typeof window === 'undefined') return;
    await import('bootstrap');
  }
}
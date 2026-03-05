import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-request-demo',
  standalone: true,
  imports: [],
  templateUrl: './request-demo.html',
  styleUrl: './request-demo.css',
})
export class RequestDemo implements OnInit {

  constructor(private seo: SeoService) { }

  ngOnInit(): void {
    this.seo.updateSEO({
      title: 'Request a Demo | FlowDesk',
      description: 'Request a live demo of FlowDesk to see how it can streamline approvals, asset management, and team workflows for your business.',
      keywords: 'FlowDesk demo, request demo, workflow automation demo',
      url: 'https://api.flowdesq.com/request-demo',
      image: 'https://api.flowdesq.com/img/og/book_demo.jpeg'
    });
  }
}
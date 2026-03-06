import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-terms-conditions',
  standalone: true,
  imports: [],
  templateUrl: './terms-conditions.html',
  styleUrl: './terms-conditions.css',
})
export class TermsConditions implements OnInit {

  constructor(private seo: SeoService) { }

  ngOnInit(): void {
    this.seo.updateSEO({
      title: 'Terms & Conditions | FlowDesk',
      description: 'Read the FlowDesk terms and conditions governing the use of our platform and services.',
      keywords: 'FlowDesk terms, terms and conditions, user agreement',
      url: 'https://api.flowdesq.com/terms_and_conditions',
      image: 'https://api.flowdesq.com/assets/og/book_demo.jpg'
    });
  }
}
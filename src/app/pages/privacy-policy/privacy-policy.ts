import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../services/seo.service';
@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [],
  templateUrl: './privacy-policy.html',
  styleUrl: './privacy-policy.css',
})
export class PrivacyPolicy implements OnInit {

  constructor(private seo: SeoService) { }

  ngOnInit(): void {
    this.seo.updateSEO({
      title: 'Privacy Policy | FlowDesk',
      description: 'Read the FlowDesk privacy policy to understand how we collect, use, and protect your personal information.',
      keywords: 'FlowDesk privacy policy, data protection, user privacy',
      url: 'https://api.flowdesq.com/privacy_policy',
      image: 'https://api.flowdesq.com/assets/og/privacy.jpg'
    });
  }
}
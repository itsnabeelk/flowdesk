import {
  Component,
  Inject,
  PLATFORM_ID,
  ViewChild,
  ElementRef,
  OnInit
} from '@angular/core';

import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { SeoService } from '../../services/seo.service';
import { APP_CONFIG } from '../../config/api.config';

declare var bootstrap: any;

@Component({
  selector: 'app-request-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './request-demo.html',
  styleUrl: './request-demo.css',
})
export class RequestDemo implements OnInit {

  @ViewChild('successToast') successToast!: ElementRef;
  @ViewChild('errorToast') errorToast!: ElementRef;

  sending = false;

  demo = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  constructor(
    private seo: SeoService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {

    this.seo.updateSEO({
      title: 'Request a Demo | FlowDesk',
      description: 'Request a live demo of FlowDesk to see how it can streamline approvals, asset management, and team workflows for your business.',
      keywords: 'FlowDesk demo, request demo, workflow automation demo',
      url: 'https://flowdesq.com/request-demo',
      image: 'https://api.flowdesq.com/img/og/book_demo.jpg'
    });

  }


  // ================= NUMBERS ONLY =================

  numbersOnly(event: KeyboardEvent) {

    const charCode = event.which ? event.which : event.keyCode;

    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      event.preventDefault();
    }

  }


  // ================= SUBMIT FORM =================

  submitDemo(form: NgForm) {

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.sending = true;

    fetch(`${APP_CONFIG.api}/request-demo`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(this.demo)
    })

      .then(async res => {

        const data = await res.json();

        this.sending = false;

        if (!res.ok) {
          this.showErrorToast(data.error || "Validation failed");
          return;
        }

        if (data.success) {

          form.resetForm();

          this.showSuccessToast();

        }

      })

      .catch(err => {

        console.error(err);

        this.sending = false;

        this.showErrorToast("Server error occurred");

      });

  }


  // ================= SUCCESS TOAST =================

  showSuccessToast() {

    if (!isPlatformBrowser(this.platformId)) return;

    const toast = new bootstrap.Toast(
      this.successToast.nativeElement,
      {
        delay: 4000,
        autohide: true
      }
    );

    toast.show();

  }


  // ================= ERROR TOAST =================

  showErrorToast(message: string) {

    if (!isPlatformBrowser(this.platformId)) return;

    const body =
      this.errorToast.nativeElement.querySelector('.toast-body');

    if (body) {
      body.innerText = message;
    }

    const toast = new bootstrap.Toast(
      this.errorToast.nativeElement,
      {
        delay: 5000,
        autohide: true
      }
    );

    toast.show();

  }

}
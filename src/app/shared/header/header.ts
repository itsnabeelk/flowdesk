import {
  Component,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
  ViewChild,
  ElementRef
} from '@angular/core';

import { isPlatformBrowser, CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

import { APP_CONFIG } from '../../config/api.config';

declare var bootstrap: any;

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header implements AfterViewInit {

  @ViewChild('successToast') successToast!: ElementRef;
  @ViewChild('errorToast') errorToast!: ElementRef;

  sending = false;

  contact = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngAfterViewInit(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    const menuToggle = document.getElementById('menuToggle') as HTMLElement;
    const overlayMenu = document.getElementById('overlayMenu') as HTMLElement;
    const header = document.querySelector('.main-header') as HTMLElement;
    const menuLinks = document.querySelectorAll('.menu-link');
    const body = document.body;

    if (!menuToggle || !overlayMenu || !header) return;

    menuToggle.addEventListener('click', () => {

      const isActive = menuToggle.classList.contains('active');

      if (isActive) closeMenu();
      else openMenu();

    });

    function openMenu() {
      menuToggle.classList.add('active');
      overlayMenu.classList.add('active');
      body.classList.add('menu-open');
    }

    function closeMenu() {
      menuToggle.classList.remove('active');
      overlayMenu.classList.remove('active');
      body.classList.remove('menu-open');
    }

    menuLinks.forEach(link => {
      link.addEventListener('click', () => closeMenu());
    });

    document.addEventListener('keydown', (e: KeyboardEvent) => {

      if (e.key === 'Escape' && overlayMenu.classList.contains('active')) {
        closeMenu();
      }

    });

    window.addEventListener('scroll', () => {

      if (window.scrollY > 80) {
        header.classList.add('header-sticky');
      } else {
        header.classList.remove('header-sticky');
      }

    });

  }

  // ================= ONLY NUMBERS =================

  numbersOnly(event: KeyboardEvent) {

    const charCode = event.which ? event.which : event.keyCode;

    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      event.preventDefault();
    }

  }

  // ================= CONTACT SUBMIT =================

  submitContact(form: NgForm) {

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.sending = true;

    fetch(`${APP_CONFIG.api}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(this.contact)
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

          this.closeModal();

          this.showSuccessToast();

        }

      })

      .catch(err => {

        console.error(err);

        this.sending = false;

        this.showErrorToast("Server error occurred");

      });

  }

  // ================= CLOSE MODAL =================

  closeModal() {

    const modal = document.getElementById('exampleModalCenter2');

    if (!modal) return;

    const modalInstance = bootstrap.Modal.getOrCreateInstance(modal);

    modalInstance.hide();

    const backdrops = document.querySelectorAll('.modal-backdrop');

    backdrops.forEach((bd: any) => bd.remove());

    document.body.classList.remove('modal-open');
    document.body.style.removeProperty('padding-right');

  }

  // ================= SUCCESS TOAST =================

  showSuccessToast() {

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
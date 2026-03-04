import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements AfterViewInit, OnDestroy {

  @ViewChild('testimonialSwiper', { static: false })
  testimonialSwiper?: ElementRef<HTMLElement>;

  private swiper?: Swiper;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const el = this.testimonialSwiper?.nativeElement;
    if (!el || this.swiper) return;

    Swiper.use([Navigation, Autoplay]);

    // ✅ FIX: select buttons globally (since they are outside swiper)
    const nextBtn = document.querySelector('.custom-next') as HTMLElement | null;
    const prevBtn = document.querySelector('.custom-prev') as HTMLElement | null;

    this.swiper = new Swiper(el, {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      speed: 700,
      autoplay: { delay: 4500, disableOnInteraction: false },

      // ✅ navigation now works
      navigation: (nextBtn && prevBtn)
        ? { nextEl: nextBtn, prevEl: prevBtn }
        : undefined,
    });
  }

  ngOnDestroy(): void {
    this.swiper?.destroy(true, true);
    this.swiper = undefined;
  }
}
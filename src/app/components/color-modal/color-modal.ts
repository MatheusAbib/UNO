import { Component, Output, EventEmitter, AfterViewInit, OnDestroy, ElementRef, HostListener } from '@angular/core';

type UnoColor = 'red' | 'green' | 'blue' | 'yellow';

@Component({
  selector: 'app-color-modal',
  standalone: true,
  templateUrl: './color-modal.html',
  styleUrls: ['./color-modal.css']
})
export class ColorModalComponent implements AfterViewInit, OnDestroy {
  private observer?: ResizeObserver;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const hand = this.host.nativeElement.closest('.game-container')?.querySelector('.player-bottom .human-cards');
    this.updateAvailableSpace();
    if (hand && typeof ResizeObserver !== 'undefined') {
      this.observer = new ResizeObserver(() => this.updateAvailableSpace());
      this.observer.observe(hand);
    }
  }

  @HostListener('window:resize')
  updateAvailableSpace(): void {
    const overlay = this.host.nativeElement.querySelector<HTMLElement>('.modal-overlay');
    const hand = this.host.nativeElement.closest('.game-container')?.querySelector('.player-bottom .human-cards');
    if (!overlay || !hand) return;
    const top = overlay.getBoundingClientRect().top + parseFloat(getComputedStyle(overlay).paddingTop);
    overlay.style.setProperty('--color-modal-space', `${Math.max(80, hand.getBoundingClientRect().top - top - 14)}px`);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  @Output() colorSelected = new EventEmitter<UnoColor>();
  @Output() close = new EventEmitter<void>();

  selectColor(color: UnoColor): void {
    this.colorSelected.emit(color);
  }
}

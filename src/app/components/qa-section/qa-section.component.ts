import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { QaSection } from '../../models/content.models';

@Component({
  selector: 'app-qa-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="section-card p-4 mb-3 border border-opacity-0 hover:border-opacity-100" style="border-color: rgba(139, 92, 246, 0.3) !important;">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h3 class="h5 fw-bold text-white d-flex align-items-center gap-2 mb-0">
          <span class="fs-4">❓</span> Q&A Section
        </h3>
        <div class="d-flex gap-1">
          <button 
            (click)="moveUp.emit()"
            class="icon-btn"
            title="Move up">
            ↑
          </button>
          <button 
            (click)="moveDown.emit()"
            class="icon-btn"
            title="Move down">
            ↓
          </button>
          <div class="divider-vertical"></div>
          <button 
            (click)="delete.emit()"
            class="icon-btn icon-btn-danger"
            title="Delete">
            🗑️
          </button>
        </div>
      </div>

      <div class="vstack gap-3">
        <div>
          <label class="form-label text-white fw-semibold mb-2">Question</label>
          <input
            type="text"
            [(ngModel)]="section.question"
            (ngModelChange)="onChange.emit()"
            placeholder="e.g., What is Angular?"
            class="form-control input-field"
          />
        </div>

        <div>
           <label class="form-label text-white fw-semibold mb-2">Answer</label>
          <textarea
            [(ngModel)]="section.answer"
            (ngModelChange)="onChange.emit()"
            placeholder="e.g., Angular is a web application framework..."
            rows="3"
            class="form-control input-field"
            style="min-height: 100px;"
          ></textarea>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class QaSectionComponent {
  @Input() section!: QaSection;
  @Output() onChange = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();
  @Output() moveUp = new EventEmitter<void>();
  @Output() moveDown = new EventEmitter<void>();
}

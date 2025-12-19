import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CodeSection } from '../../models/content.models';

@Component({
  selector: 'app-code-block',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="section-card p-4 mb-3 border border-opacity-0 hover:border-opacity-100" style="border-color: rgba(139, 92, 246, 0.3) !important;">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h3 class="h5 fw-bold text-white d-flex align-items-center gap-2 mb-0">
          <span class="fs-4">💻</span> Code Snippet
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
           <label class="form-label text-white fw-semibold mb-2">Language</label>
          <div class="position-relative">
            <select
              [(ngModel)]="section.language"
              (ngModelChange)="onChange.emit()"
              class="form-select input-field"
            >
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="csharp">C#</option>
              <option value="go">Go</option>
              <option value="rust">Rust</option>
              <option value="html">HTML</option>
              <option value="css">CSS</option>
              <option value="sql">SQL</option>
              <option value="shell">Shell/Bash</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div>
           <label class="form-label text-white fw-semibold mb-2">Source Code</label>
          <textarea
            [(ngModel)]="section.code"
            (ngModelChange)="onChange.emit()"
            placeholder="Paste your code here..."
            rows="8"
            class="form-control input-field font-monospace small"
            style="background: rgba(15, 23, 42, 0.9) !important; border-color: #020617 !important;"
          ></textarea>
        </div>

        <div>
           <label class="form-label text-white fw-semibold mb-2">Expected Output <span class="text-muted fw-normal">(optional)</span></label>
          <textarea
            [(ngModel)]="section.exampleOutput"
            (ngModelChange)="onChange.emit()"
            placeholder="Result of execution..."
            rows="3"
            class="form-control input-field font-monospace small"
            style="background: rgba(15, 23, 42, 0.9) !important; border-color: #020617 !important;"
          ></textarea>
        </div>

        <!-- Terminal-style preview -->
        <div *ngIf="section.code" class="mt-3 pt-3 border-top border-opacity-10" style="border-color: white !important;">
          <p class="text-uppercase text-muted small fw-semibold mb-2" style="font-size: 11px; letter-spacing: 0.05em;">Preview</p>
          <div class="bg-dark rounded-3 p-3 border border-secondary border-opacity-25 shadow-sm overflow-hidden">
             <div class="d-flex align-items-center gap-2 mb-3 opacity-50">
               <div class="rounded-circle bg-danger" style="width: 10px; height: 10px;"></div>
               <div class="rounded-circle bg-warning" style="width: 10px; height: 10px;"></div>
               <div class="rounded-circle bg-success" style="width: 10px; height: 10px;"></div>
             </div>
            <pre class="font-monospace small text-success mb-0" style="white-space: pre-wrap; line-height: 1.6;">{{ formatCodePreview(section.code) }}</pre>
            <div *ngIf="section.exampleOutput" class="mt-3 pt-3 border-top border-secondary border-opacity-25">
              <pre class="font-monospace small text-muted mb-0" style="white-space: pre-wrap;">{{ section.exampleOutput }}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CodeBlockComponent {
  @Input() section!: CodeSection;
  @Output() onChange = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();
  @Output() moveUp = new EventEmitter<void>();
  @Output() moveDown = new EventEmitter<void>();

  formatCodePreview(code: string): string {
    return code ? code.split('\n').map(line => `$ ${line}`).join('\n') : '';
  }
}

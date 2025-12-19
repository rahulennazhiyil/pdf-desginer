import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PdfSettings } from '../../models/content.models';

@Component({
  selector: 'app-customization-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="glass-card rounded-2xl p-6 h-full overflow-y-auto space-y-8 custom-scrollbar">
      <h2 class="text-2xl font-extrabold text-white flex items-center gap-3 sticky top-0 bg-dark-800/90 backdrop-blur-sm py-3 z-20">
        <span class="text-primary-300 text-2xl">⚙️</span> Settings
      </h2>

      <!-- General Settings -->
      <div class="space-y-4">
        <h3 class="text-sm font-bold text-slate-300 uppercase tracking-wide border-b border-white/10 pb-2">General</h3>
        
        <div class="grid grid-cols-1 gap-4">
          <div>
            <label class="block text-sm font-semibold text-slate-200 mb-2">Font Family</label>
            <div class="relative">
              <select
                [(ngModel)]="settings.general.fontFamily"
                (ngModelChange)="onChange.emit()"
                class="input-field appearance-none cursor-pointer"
              >
                <option value="Roboto">Roboto</option>
                <option value="Arial">Arial</option>
                <option value="Courier New">Courier New</option>
                <option value="Times New Roman">Times New Roman</option>
              </select>
              <div class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">▼</div>
            </div>
          </div>

          <div>
             <div class="flex justify-between mb-2">
              <label class="text-sm font-semibold text-slate-200">Font Size</label>
              <span class="text-sm text-primary-300 font-mono font-bold">{{ settings.general.fontSize }}pt</span>
            </div>
            <input
              type="range"
              [(ngModel)]="settings.general.fontSize"
              (ngModelChange)="onChange.emit()"
              min="8"
              max="24"
              class="w-full accent-primary-500 h-1 bg-dark-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-slate-200 mb-2">Orientation</label>
             <div class="flex bg-dark-950/50 p-1 rounded-lg border border-dark-700">
               <button 
                 type="button"
                 (click)="settings.general.pageOrientation = 'portrait'; onChange.emit()"
                 [class.bg-primary-600]="settings.general.pageOrientation === 'portrait'"
                 [class.text-white]="settings.general.pageOrientation === 'portrait'"
                 [class.text-slate-400]="settings.general.pageOrientation !== 'portrait'"
                 class="flex-1 py-1.5 text-xs font-medium rounded transition-all duration-200"
               >Portrait</button>
               <button 
                 type="button"
                 (click)="settings.general.pageOrientation = 'landscape'; onChange.emit()"
                 [class.bg-primary-600]="settings.general.pageOrientation === 'landscape'"
                 [class.text-white]="settings.general.pageOrientation === 'landscape'"
                 [class.text-slate-400]="settings.general.pageOrientation !== 'landscape'"
                 class="flex-1 py-1.5 text-xs font-medium rounded transition-all duration-200"
               >Landscape</button>
             </div>
          </div>
          
           <div>
            <label class="block text-xs font-medium text-slate-400 mb-1.5">Background Type</label>
            <div class="flex bg-dark-950/50 p-1 rounded-lg border border-dark-700 mb-3">
              <button 
                type="button"
                (click)="settings.background.type = 'solid'; onChange.emit()"
                [class.bg-primary-600]="settings.background.type === 'solid'"
                [class.text-white]="settings.background.type === 'solid'"
                [class.text-slate-400]="settings.background.type !== 'solid'"
                class="flex-1 py-1.5 text-xs font-medium rounded transition-all duration-200"
              >Solid</button>
              <button 
                type="button"
                (click)="settings.background.type = 'gradient'; onBackgroundTypeChange()"
                [class.bg-primary-600]="settings.background.type === 'gradient'"
                [class.text-white]="settings.background.type === 'gradient'"
                [class.text-slate-400]="settings.background.type !== 'gradient'"
                class="flex-1 py-1.5 text-xs font-medium rounded transition-all duration-200"
              >Gradient</button>
              <button 
                type="button"
                (click)="settings.background.type = 'image'; onChange.emit()"
                [class.bg-primary-600]="settings.background.type === 'image'"
                [class.text-white]="settings.background.type === 'image'"
                [class.text-slate-400]="settings.background.type !== 'image'"
                class="flex-1 py-1.5 text-xs font-medium rounded transition-all duration-200"
              >Image</button>
            </div>

            <!-- Solid Color Controls -->
            <div *ngIf="settings.background.type === 'solid'" class="flex gap-3 items-center">
              <input
                type="color"
                [(ngModel)]="settings.background.color"
                (ngModelChange)="onChange.emit()"
                class="w-10 h-10 rounded-full border-none cursor-pointer bg-transparent p-0 overflow-hidden"
              />
              <span class="text-xs text-slate-400">Pick a solid color</span>
            </div>

            <!-- Gradient Controls -->
            <div *ngIf="settings.background.type === 'gradient'" class="space-y-3">
              <div class="flex gap-3 items-center">
                <div class="flex-1">
                  <label class="block text-[10px] text-slate-500 uppercase mb-1">Start Color</label>
                  <input
                    type="color"
                    [(ngModel)]="settings.background.gradient!.startColor"
                    (ngModelChange)="onChange.emit()"
                    class="w-full h-8 rounded border-none cursor-pointer bg-transparent p-0 overflow-hidden"
                  />
                </div>
                <div class="flex-1">
                  <label class="block text-[10px] text-slate-500 uppercase mb-1">End Color</label>
                  <input
                    type="color"
                    [(ngModel)]="settings.background.gradient!.endColor"
                    (ngModelChange)="onChange.emit()"
                    class="w-full h-8 rounded border-none cursor-pointer bg-transparent p-0 overflow-hidden"
                  />
                </div>
              </div>
              <div>
                <label class="block text-[10px] text-slate-500 uppercase mb-1">Direction</label>
                <div class="relative">
                  <select
                    [(ngModel)]="settings.background.gradient!.direction"
                    (ngModelChange)="onChange.emit()"
                    class="input-field appearance-none cursor-pointer"
                  >
                    <option value="horizontal">Horizontal →</option>
                    <option value="vertical">Vertical ↓</option>
                    <option value="diagonal">Diagonal ↘</option>
                  </select>
                  <div class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">▼</div>
                </div>
              </div>
            </div>

            <!-- Image Upload Controls -->
            <div *ngIf="settings.background.type === 'image'" class="space-y-2">
              <input
                type="file"
                accept="image/*"
                (change)="onBackgroundImageChange($event)"
                class="text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-medium file:bg-primary-600 file:text-white hover:file:bg-primary-700 file:cursor-pointer cursor-pointer"
              />
              <p class="text-[10px] text-slate-500">Max 5MB. Applied with reduced opacity.</p>
            </div>

             <!-- Apply to all pages checkbox -->
            <div class="flex items-center gap-2 mt-3">
              <input
                type="checkbox"
                id="applyToAllPages"
                [(ngModel)]="settings.background.applyToAllPages"
                (ngModelChange)="onChange.emit()"
                class="w-4 h-4 accent-primary-500 rounded border-dark-600 bg-dark-900"
                />
                <label for="applyToAllPages" class="text-sm text-slate-200 font-medium">All pages</label>
              </div>
          </div>
        </div>
      </div>

      <!-- Header Settings -->
      <div class="space-y-4">
        <h3 class="text-sm font-bold text-slate-200 uppercase tracking-wide border-b border-white/10 pb-2">Header</h3>
        
        <div class="space-y-3">
          <div>
            <label class="block text-sm font-semibold text-slate-200 mb-2">Document Title</label>
            <input
              type="text"
              [(ngModel)]="settings.header.title"
              (ngModelChange)="onChange.emit()"
              placeholder="e.g. Project Proposal"
              class="input-field"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
             <div>
              <label class="block text-sm font-semibold text-slate-200 mb-2">Author</label>
              <input
                type="text"
                [(ngModel)]="settings.header.author"
                (ngModelChange)="onChange.emit()"
                class="input-field"
              />
            </div>
             <div>
              <label class="block text-sm font-semibold text-slate-200 mb-2">Date</label>
              <input
                type="text"
                [(ngModel)]="settings.header.date"
                (ngModelChange)="onChange.emit()"
                class="input-field"
              />
            </div>
          </div>

          <div class="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              id="showPageNumbers"
              [(ngModel)]="settings.header.showPageNumbers"
              (ngModelChange)="onChange.emit()"
              class="w-4 h-4 accent-primary-500 rounded border-dark-600 bg-dark-900"
            />
            <label for="showPageNumbers" class="text-sm text-slate-200 font-medium">Show page numbers</label>
          </div>

          <!-- Header Image/Logo -->
          <div class="mt-4 pt-4 border-t border-white/10">
            <label class="block text-sm font-semibold text-slate-200 mb-3">Header Image</label>
            
            <!-- Image Preview (if uploaded) -->
            <div *ngIf="settings.header.logo" class="mb-3 p-3 bg-dark-950/50 rounded-lg border border-dark-700">
              <div class="flex items-center gap-3">
                <img 
                  [src]="settings.header.logo.dataUrl" 
                  [alt]="'Header logo'"
                  [style.max-width.px]="settings.header.logo.width || 50"
                  class="max-h-12 object-contain"
                />
                <button
                  type="button"
                  (click)="removeHeaderLogo()"
                  class="ml-auto px-3 py-1.5 text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>

            <!-- File Upload -->
            <div class="space-y-3">
              <input
                type="file"
                accept="image/*"
                (change)="onHeaderLogoChange($event)"
                class="text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-medium file:bg-primary-600 file:text-white hover:file:bg-primary-700 file:cursor-pointer cursor-pointer"
              />
              <p class="text-[10px] text-slate-500">PNG, JPG, GIF. Max 5MB.</p>
            </div>

            <!-- Alignment Controls (shown only when image is uploaded) -->
            <div *ngIf="settings.header.logo" class="mt-3 space-y-3">
              <div>
                <label class="block text-xs font-medium text-slate-400 mb-2">Alignment</label>
                <div class="flex bg-dark-950/50 p-1 rounded-lg border border-dark-700">
                  <button 
                    type="button"
                    (click)="settings.header.logo.alignment = 'left'; onChange.emit()"
                    [class.bg-primary-600]="settings.header.logo.alignment === 'left'"
                    [class.text-white]="settings.header.logo.alignment === 'left'"
                    [class.text-slate-400]="settings.header.logo.alignment !== 'left'"
                    class="flex-1 py-1.5 text-xs font-medium rounded transition-all duration-200"
                  >Left</button>
                  <button 
                    type="button"
                    (click)="settings.header.logo.alignment = 'center'; onChange.emit()"
                    [class.bg-primary-600]="settings.header.logo.alignment === 'center'"
                    [class.text-white]="settings.header.logo.alignment === 'center'"
                    [class.text-slate-400]="settings.header.logo.alignment !== 'center'"
                    class="flex-1 py-1.5 text-xs font-medium rounded transition-all duration-200"
                  >Center</button>
                  <button 
                    type="button"
                    (click)="settings.header.logo.alignment = 'right'; onChange.emit()"
                    [class.bg-primary-600]="settings.header.logo.alignment === 'right'"
                    [class.text-white]="settings.header.logo.alignment === 'right'"
                    [class.text-slate-400]="settings.header.logo.alignment !== 'right'"
                    class="flex-1 py-1.5 text-xs font-medium rounded transition-all duration-200"
                  >Right</button>
                </div>
              </div>

              <!-- Width Slider -->
              <div>
                <div class="flex justify-between mb-2">
                  <label class="text-xs font-medium text-slate-400">Width</label>
                  <span class="text-xs text-primary-300 font-mono font-bold">{{ settings.header.logo.width || 50 }}px</span>
                </div>
                <input
                  type="range"
                  [(ngModel)]="settings.header.logo.width"
                  (ngModelChange)="onChange.emit()"
                  min="20"
                  max="200"
                  class="w-full accent-primary-500 h-1 bg-dark-700 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Settings -->
      <div class="space-y-4">
        <h3 class="text-sm font-bold text-slate-200 uppercase tracking-wide border-b border-white/10 pb-2">Footer</h3>
        
        <div>
          <label class="block text-sm font-semibold text-slate-200 mb-2">Footer Text</label>
          <input
            type="text"
            [(ngModel)]="settings.footer.text"
            (ngModelChange)="onChange.emit()"
            placeholder="e.g. Confidential - Internal Use Only"
            class="input-field"
          />
        </div>
      </div>
      
       <!-- Margins -->
       <div class="space-y-4">
        <h3 class="text-sm font-bold text-slate-200 uppercase tracking-wide border-b border-white/10 pb-2">Margins (pt)</h3>
         <div class="grid grid-cols-2 gap-3">
              <div class="space-y-1">
                <label class="text-xs text-slate-300 uppercase font-semibold">Top</label>
                <input type="number" [(ngModel)]="settings.general.pageMargins.top" (ngModelChange)="onChange.emit()" class="input-field text-center" />
              </div>
              <div class="space-y-1">
                <label class="text-xs text-slate-300 uppercase font-semibold">Bottom</label>
                <input type="number" [(ngModel)]="settings.general.pageMargins.bottom" (ngModelChange)="onChange.emit()" class="input-field text-center" />
              </div>
               <div class="space-y-1">
                <label class="text-xs text-slate-300 uppercase font-semibold">Left</label>
                <input type="number" [(ngModel)]="settings.general.pageMargins.left" (ngModelChange)="onChange.emit()" class="input-field text-center" />
              </div>
              <div class="space-y-1">
                <label class="text-xs text-slate-300 uppercase font-semibold">Right</label>
                <input type="number" [(ngModel)]="settings.general.pageMargins.right" (ngModelChange)="onChange.emit()" class="input-field text-center" />
              </div>
         </div>
      </div>
      
    </div>
  `,
  styles: []
})
export class CustomizationPanelComponent {
  @Input() settings!: PdfSettings;
  @Output() onChange = new EventEmitter<void>();

  async onHeaderLogoChange(event: Event): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      const dataUrl = await this.fileToBase64(file);
      this.settings.header.logo = {
        dataUrl,
        alignment: 'center',
        width: 50
      };
      this.onChange.emit();
    }
  }

  removeHeaderLogo(): void {
    this.settings.header.logo = undefined;
    this.onChange.emit();
  }

  async onFooterLogoChange(event: Event): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      const dataUrl = await this.fileToBase64(file);
      this.settings.footer.logo = {
        dataUrl,
        alignment: 'center',
        width: 40
      };
      this.onChange.emit();
    }
  }

  onBackgroundTypeChange(): void {
    // Initialize gradient defaults when gradient is selected
    if (this.settings.background.type === 'gradient' && !this.settings.background.gradient) {
      this.settings.background.gradient = {
        startColor: '#667eea',
        endColor: '#764ba2',
        direction: 'vertical'
      };
    }
    this.onChange.emit();
  }

  async onBackgroundImageChange(event: Event): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      const dataUrl = await this.fileToBase64(file);
      this.settings.background.image = dataUrl;
      this.onChange.emit();
    }
  }

  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
}

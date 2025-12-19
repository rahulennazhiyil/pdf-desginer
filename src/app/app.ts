import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContentService } from './services/content.service';
import { PdfGenerationService } from './services/pdf-generation.service';
import { QaSectionComponent } from './components/qa-section/qa-section.component';
import { TextBlockComponent } from './components/text-block/text-block.component';
import { CodeBlockComponent } from './components/code-block/code-block.component';
import { CustomizationPanelComponent } from './components/customization-panel/customization-panel.component';
import { PdfSettings, DEFAULT_PDF_SETTINGS, AnySection } from './models/content.models';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule,
    QaSectionComponent,
    TextBlockComponent,
    CodeBlockComponent,
    CustomizationPanelComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Services
  constructor(
    public contentService: ContentService,
    private pdfService: PdfGenerationService
  ) {}

  // PDF Settings
  pdfSettings = signal<PdfSettings>(DEFAULT_PDF_SETTINGS);
  
  // Loading state
  isGenerating = signal(false);

  // Filename for PDF
  pdfFilename = signal('my-document.pdf');

  /**
   * Add different types of sections
   */
  addQaSection(): void {
    this.contentService.addQaSection();
  }

  addTextSection(): void {
    this.contentService.addTextSection();
  }

  addCodeSection(): void {
    this.contentService.addCodeSection();
  }

  /**
   * Delete a section
   */
  deleteSection(id: string): void {
    this.contentService.deleteSection(id);
  }

  /**
   * Move section up/down
   */
  moveSectionUp(id: string): void {
    this.contentService.moveSectionUp(id);
  }

  moveSectionDown(id: string): void {
    this.contentService.moveSectionDown(id);
  }

  /**
   * Generate and download PDF
   */
  generatePdf(): void {
    const sections = this.contentService.sections();
    
    if (sections.length === 0) {
      alert('Please add at least one section before generating PDF');
      return;
    }

    this.isGenerating.set(true);

    // Small delay to show loading state
    setTimeout(() => {
      try {
        this.pdfService.generatePdf(
          sections,
          this.pdfSettings(),
          this.pdfFilename()
        );
      } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Error generating PDF. Please check your content and try again.');
      } finally {
        this.isGenerating.set(false);
      }
    }, 300);
  }

  /**
   * Format code for preview with terminal prompt
   */
  formatCodePreview(code: string): string {
    return code.split('\n').map(line => `$ ${line}`).join('\n');
  }

  /**
   * Track by function for ngFor
   */
  trackBySection(index: number, section: AnySection): string {
    return section.id;
  }
}

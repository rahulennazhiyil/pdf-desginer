import { Injectable, signal } from '@angular/core';
import { AnySection, QaSection, TextSection, CodeSection } from '../models/content.models';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  // Signal for reactive content management
  private sectionsSignal = signal<AnySection[]>([]);
  
  // Expose as readonly
  readonly sections = this.sectionsSignal.asReadonly();

  private nextId = 1;

  constructor() { }

  /**
   * Add a new Q&A section
   */
  addQaSection(): void {
    const newSection: QaSection = {
      id: this.generateId(),
      type: 'qa',
      order: this.sectionsSignal().length,
      question: '',
      answer: ''
    };
    
    this.sectionsSignal.update(sections => [...sections, newSection]);
  }

  /**
   * Add a new text section
   */
  addTextSection(): void {
    const newSection: TextSection = {
      id: this.generateId(),
      type: 'text',
      order: this.sectionsSignal().length,
      title: '',
      content: ''
    };
    
    this.sectionsSignal.update(sections => [...sections, newSection]);
  }

  /**
   * Add a new code section
   */
  addCodeSection(): void {
    const newSection: CodeSection = {
      id: this.generateId(),
      type: 'code',
      order: this.sectionsSignal().length,
      language: 'javascript',
      code: '',
      exampleOutput: ''
    };
    
    this.sectionsSignal.update(sections => [...sections, newSection]);
  }

  /**
   * Update a section
   */
  updateSection(id: string, updates: Partial<AnySection>): void {
    this.sectionsSignal.update(sections =>
      sections.map(section =>
        section.id === id ? { ...section, ...updates } as AnySection : section
      )
    );
  }

  /**
   * Delete a section
   */
  deleteSection(id: string): void {
    this.sectionsSignal.update(sections => {
      const filtered = sections.filter(s => s.id !== id);
      // Reorder remaining sections
      return filtered.map((section, index) => ({
        ...section,
        order: index
      }));
    });
  }

  /**
   * Move section up
   */
  moveSectionUp(id: string): void {
    const sections = this.sectionsSignal();
    const index = sections.findIndex(s => s.id === id);
    
    if (index > 0) {
      const newSections = [...sections];
      [newSections[index - 1], newSections[index]] = [newSections[index], newSections[index - 1]];
      
      // Update order
      newSections.forEach((section, idx) => {
        section.order = idx;
      });
      
      this.sectionsSignal.set(newSections);
    }
  }

  /**
   * Move section down
   */
  moveSectionDown(id: string): void {
    const sections = this.sectionsSignal();
    const index = sections.findIndex(s => s.id === id);
    
    if (index < sections.length - 1) {
      const newSections = [...sections];
      [newSections[index], newSections[index + 1]] = [newSections[index + 1], newSections[index]];
      
      // Update order
      newSections.forEach((section, idx) => {
        section.order = idx;
      });
      
      this.sectionsSignal.set(newSections);
    }
  }

  /**
   * Clear all sections
   */
  clearAll(): void {
    this.sectionsSignal.set([]);
    this.nextId = 1;
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return `section-${this.nextId++}-${Date.now()}`;
  }
}

import { Injectable } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { 
  AnySection, 
  PdfSettings, 
  QaSection, 
  TextSection, 
  CodeSection 
} from '../models/content.models';

// Initialize pdfMake with fonts
(pdfMake as any).vfs = (pdfFonts as any).pdfMake?.vfs || pdfFonts;

@Injectable({
  providedIn: 'root'
})
export class PdfGenerationService {

  constructor() { }

  /**
   * Generate and download PDF from content sections and settings
   */
  generatePdf(sections: AnySection[], settings: PdfSettings, filename: string = 'document.pdf'): void {
    const docDefinition = this.buildDocumentDefinition(sections, settings);
    pdfMake.createPdf(docDefinition).download(filename);
  }

  /**
   * Build pdfMake document definition
   */
  private buildDocumentDefinition(sections: AnySection[], settings: PdfSettings): any {
    const content: any[] = [];

    // Sort sections by order
    const sortedSections = [...sections].sort((a, b) => a.order - b.order);

    // Build content for each section
    sortedSections.forEach((section, index) => {
      if (index > 0) {
        // Add spacing between sections
        content.push({ text: '', margin: [0, 10, 0, 10] });
      }

      switch (section.type) {
        case 'qa':
          content.push(...this.buildQaSection(section as QaSection, settings));
          break;
        case 'text':
          content.push(...this.buildTextSection(section as TextSection, settings));
          break;
        case 'code':
          content.push(...this.buildCodeSection(section as CodeSection, settings));
          break;
      }
    });

    return {
      pageSize: 'A4',
      pageOrientation: settings.general.pageOrientation,
      pageMargins: [
        settings.general.pageMargins.left,
        settings.general.pageMargins.top + (settings.header.title || settings.header.logo ? 60 : 0),
        settings.general.pageMargins.right,
        settings.general.pageMargins.bottom + (settings.footer.text || settings.footer.logo ? 40 : 0)
      ],
      header: this.buildHeader(settings),
      footer: this.buildFooter(settings),
      background: this.buildBackground(settings),
      content: content,
      defaultStyle: {
        font: this.mapFontFamily(settings.general.fontFamily),
        fontSize: settings.general.fontSize,
      },
      styles: {
        header: {
          fontSize: 18,
          bold: true,
          margin: [0, 0, 0, 10]
        },
        subheader: {
          fontSize: 14,
          bold: true,
          margin: [0, 10, 0, 5]
        },
        question: {
          fontSize: settings.general.fontSize + 2,
          bold: true,
          margin: [0, 5, 0, 5]
        },
        answer: {
          margin: [0, 0, 0, 10]
        },
        code: {
          font: 'Courier',
          fontSize: settings.general.fontSize - 1,
        }
      }
    };
  }

  /**
   * Build Q&A section content
   */
  private buildQaSection(section: QaSection, settings: PdfSettings): any[] {
    return [
      {
        text: `Q: ${section.question}`,
        style: 'question'
      },
      {
        text: `A: ${section.answer}`,
        style: 'answer'
      }
    ];
  }

  /**
   * Build text section content
   */
  private buildTextSection(section: TextSection, settings: PdfSettings): any[] {
    const content: any[] = [];
    
    if (section.title) {
      content.push({
        text: section.title,
        style: 'subheader'
      });
    }
    
    content.push({
      text: section.content,
      margin: [0, 0, 0, 10]
    });
    
    return content;
  }

  /**
   * Build code section with terminal styling
   */
  private buildCodeSection(section: CodeSection, settings: PdfSettings): any[] {
    const content: any[] = [];

    // Code block with terminal styling
    const codeLines = section.code.split('\n');
    const formattedCode = codeLines.map(line => `$ ${line}`).join('\n');

    content.push({
      table: {
        widths: ['*'],
        body: [
          [
            {
              text: formattedCode,
              style: 'code',
              color: '#00ff00',
              fillColor: '#1e1e1e',
              margin: [10, 10, 10, 10]
            }
          ]
        ]
      },
      layout: {
        defaultBorder: false,
        paddingLeft: () => 0,
        paddingRight: () => 0,
        paddingTop: () => 0,
        paddingBottom: () => 0
      },
      margin: [0, 5, 0, 5]
    });

    // Example output if provided
    if (section.exampleOutput) {
      content.push({
        table: {
          widths: ['*'],
          body: [
            [
              {
                text: `Output:\n${section.exampleOutput}`,
                style: 'code',
                color: '#d4d4d4',
                fillColor: '#2d2d2d',
                margin: [10, 10, 10, 10]
              }
            ]
          ]
        },
        layout: {
          defaultBorder: false,
          paddingLeft: () => 0,
          paddingRight: () => 0,
          paddingTop: () => 0,
          paddingBottom: () => 0
        },
        margin: [0, 0, 0, 10]
      });
    }

    return content;
  }

  /**
   * Build header
   */
  private buildHeader(settings: PdfSettings): any {
    if (!settings.header.title && !settings.header.logo && !settings.header.author && !settings.header.date) {
      return null;
    }

    return (currentPage: number, pageCount: number) => {
      const headerContent: any[] = [];

      // Logo
      if (settings.header.logo) {
        headerContent.push({
          image: settings.header.logo.dataUrl,
          width: settings.header.logo.width || 50,
          alignment: settings.header.logo.alignment,
          margin: [40, 20, 40, 5]
        });
      }

      // Title, author, date
      const textContent: any[] = [];
      if (settings.header.title) {
        textContent.push({ text: settings.header.title, fontSize: 16, bold: true });
      }
      if (settings.header.author) {
        textContent.push({ text: `By: ${settings.header.author}`, fontSize: 10, margin: [0, 2, 0, 0] });
      }
      if (settings.header.date) {
        textContent.push({ text: settings.header.date, fontSize: 10, margin: [0, 2, 0, 0] });
      }

      if (textContent.length > 0) {
        headerContent.push({
          stack: textContent,
          margin: [40, settings.header.logo ? 5 : 20, 40, 5]
        });
      }

      // Page numbers
      if (settings.header.showPageNumbers) {
        headerContent.push({
          text: `Page ${currentPage} of ${pageCount}`,
          alignment: 'right',
          fontSize: 9,
          margin: [40, 5, 40, 10]
        });
      }

      return headerContent.length > 0 ? { stack: headerContent } : null;
    };
  }

  /**
   * Build footer
   */
  private buildFooter(settings: PdfSettings): any {
    if (!settings.footer.text && !settings.footer.logo) {
      return null;
    }

    return () => {
      const footerContent: any[] = [];

      if (settings.footer.logo) {
        footerContent.push({
          image: settings.footer.logo.dataUrl,
          width: settings.footer.logo.width || 40,
          alignment: settings.footer.logo.alignment,
          margin: [40, 10, 40, 5]
        });
      }

      if (settings.footer.text) {
        footerContent.push({
          text: settings.footer.text,
          alignment: 'center',
          fontSize: 9,
          margin: [40, 5, 40, 10]
        });
      }

      return footerContent.length > 0 ? { stack: footerContent } : null;
    };
  }

  /**
   * Build background
   */
  private buildBackground(settings: PdfSettings): any {
    const pageWidth = settings.general.pageOrientation === 'portrait' ? 595 : 842;
    const pageHeight = settings.general.pageOrientation === 'portrait' ? 842 : 595;

    // Handle image background
    if (settings.background.type === 'image' && settings.background.image) {
      return {
        image: settings.background.image,
        width: pageWidth,
        height: pageHeight,
        opacity: 0.1
      };
    }

    // Handle gradient background
    if (settings.background.type === 'gradient' && settings.background.gradient) {
      const { startColor, endColor, direction } = settings.background.gradient;
      
      // Map direction to gradient coordinates
      let x1 = 0, y1 = 0, x2 = 0, y2 = 0;
      
      switch (direction) {
        case 'horizontal':
          x1 = 0; y1 = 0;
          x2 = pageWidth; y2 = 0;
          break;
        case 'vertical':
          x1 = 0; y1 = 0;
          x2 = 0; y2 = pageHeight;
          break;
        case 'diagonal':
          x1 = 0; y1 = 0;
          x2 = pageWidth; y2 = pageHeight;
          break;
      }

      return (currentPage: number) => {
        return {
          canvas: [
            {
              type: 'rect',
              x: 0,
              y: 0,
              w: pageWidth,
              h: pageHeight,
              linearGradient: [startColor, endColor],
              gradientCoordinates: [x1, y1, x2, y2]
            }
          ]
        };
      };
    }

    // Handle solid color background
    if (settings.background.type === 'solid' && settings.background.color) {
      return (currentPage: number) => {
        return {
          canvas: [
            {
              type: 'rect',
              x: 0,
              y: 0,
              w: pageWidth,
              h: pageHeight,
              color: settings.background.color
            }
          ]
        };
      };
    }

    return null;
  }

  /**
   * Map font family names to pdfMake font names
   */
  private mapFontFamily(fontFamily: string): string {
    const fontMap: { [key: string]: string } = {
      'Roboto': 'Roboto',
      'Arial': 'Helvetica',
      'Courier New': 'Courier',
      'Times New Roman': 'Times'
    };

    return fontMap[fontFamily] || 'Roboto';
  }
}

/**
 * Content Models for PDF Designer
 * Defines the structure for different types of content sections
 */

export type SectionType = 'qa' | 'text' | 'code';

export interface ContentSection {
  id: string;
  type: SectionType;
  order: number;
}

export interface QaSection extends ContentSection {
  type: 'qa';
  question: string;
  answer: string;
}

export interface TextSection extends ContentSection {
  type: 'text';
  title?: string;
  content: string;
}

export interface CodeSection extends ContentSection {
  type: 'code';
  language: string;
  code: string;
  exampleOutput?: string;
}

export type AnySection = QaSection | TextSection | CodeSection;

/**
 * PDF Customization Settings
 */

export interface ImageData {
  dataUrl: string; // Base64 encoded image
  alignment: 'left' | 'center' | 'right';
  width?: number;
  height?: number;
}

export interface HeaderSettings {
  logo?: ImageData;
  title?: string;
  author?: string;
  date?: string;
  showPageNumbers: boolean;
}

export interface FooterSettings {
  logo?: ImageData;
  text?: string;
}

export interface BackgroundSettings {
  type: 'solid' | 'gradient' | 'image';
  color?: string; // For solid backgrounds
  gradient?: {
    startColor: string;
    endColor: string;
    direction: 'horizontal' | 'vertical' | 'diagonal';
  };
  image?: string; // Base64 encoded image
  applyToAllPages: boolean;
}

export interface GeneralSettings {
  fontFamily: 'Roboto' | 'Arial' | 'Courier New' | 'Times New Roman';
  fontSize: number;
  pageMargins: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  pageOrientation: 'portrait' | 'landscape';
}

export interface PdfSettings {
  header: HeaderSettings;
  footer: FooterSettings;
  background: BackgroundSettings;
  general: GeneralSettings;
}

/**
 * Default settings
 */

export const DEFAULT_PDF_SETTINGS: PdfSettings = {
  header: {
    showPageNumbers: true,
  },
  footer: {},
  background: {
    type: 'solid',
    applyToAllPages: true,
  },
  general: {
    fontFamily: 'Roboto',
    fontSize: 12,
    pageMargins: {
      top: 40,
      right: 40,
      bottom: 40,
      left: 40,
    },
    pageOrientation: 'portrait',
  },
};

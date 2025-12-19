# PDF Designer - Angular Application

A modern, client-side Angular application for creating custom content (Q&A sections, text blocks, code snippets) and generating beautifully formatted PDFs using pdfmake.

## Features

- **Dynamic Content Editor**: Add Q&A sections, text blocks, and code snippets with syntax highlighting
- **Real-time Preview**: See your content formatted as it will appear in the PDF
- **PDF Customization**:
  - Custom headers with logo, title, author, and date
  - Custom footers with logo and text
  - Background colors
  - Font family and size selection
  - Page margins and orientation
  - Automatic page numbering
- **Code Block Styling**: Terminal-style code blocks with dark background and monospace font
- **Client-side Generation**: All PDF generation happens in the browser - no backend required

## Tech Stack

- **Angular** (latest version with standalone components)
- **TypeScript**
- **Tailwind CSS** for styling
- **pdfmake** for client-side PDF generation
- **Angular Signals** for reactive state management

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Navigate to the project directory:

```bash
cd c:\pdf_designer\pdf-designer
```

2. Install dependencies (already done):

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm run dev
# or
ng serve
```

The application will be available at `http://localhost:4300`

### Building for Production

To create a production build:

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## Usage Guide

### Adding Content

1. **Q&A Section**: Click "Add Q&A" to add a question and answer pair
2. **Text Block**: Click "Add Text" to add free-form text content
3. **Code Block**: Click "Add Code" to add code snippets with optional output

### Customizing PDF

Use the right sidebar to customize:

- **Header**: Add title, author, date, and logo
- **Footer**: Add custom text and logo
- **Background**: Set background color
- **General Settings**: Choose font, size, margins, and orientation

### Generating PDF

1. Add at least one content section
2. Customize PDF settings (optional)
3. Enter a filename
4. Click "Generate PDF"

The PDF will automatically download to your default downloads folder.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── qa-section/           # Q&A section component
│   │   ├── text-block/           # Text block component
│   │   ├── code-block/           # Code block component
│   │   └── customization-panel/  # PDF settings panel
│   ├── models/
│   │   └── content.models.ts     # TypeScript interfaces
│   ├── services/
│   │   ├── content.service.ts    # Content management
│   │   └── pdf-generation.service.ts  # PDF generation logic
│   ├── app.ts                    # Main app component
│   └── app.html                  # Main template
├── styles.css                    # Global styles
└── main.ts                       # Application entry point
```

## pdfmake Notes

### Code Block Styling

Code blocks are rendered with terminal-style formatting:

- Dark background (#1e1e1e)
- Green text for code (#00ff00)
- Gray text for output (#d4d4d4)
- Command prompt prefix ($)

### Custom Fonts

The application uses pdfmake's built-in fonts:

- Roboto (default)
- Helvetica (Arial)
- Courier (Courier New)
- Times (Times New Roman)

### Image Handling

Images are converted to base64 and embedded directly in the PDF. Maximum file size is 5MB.

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari

## License

MIT

## Author

Created with Angular and pdfmake

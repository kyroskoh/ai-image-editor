# AI Image Editor

A powerful, web-based AI image editor built with Next.js that provides intelligent image editing capabilities powered by artificial intelligence.

## Features

- 🤖 **AI-Powered Editing**: Advanced AI algorithms for intelligent image enhancement
- 🎨 **Multiple Edit Options**: Various editing tools and filters
- 📁 **Drag & Drop Upload**: Easy file upload with drag-and-drop support
- ⚡ **Fast Processing**: Optimized image processing with Sharp
- 🎯 **User-Friendly Interface**: Clean, intuitive design built with React
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ai-image-editor
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the AI Image Editor.

## Usage

1. **Upload Image**: Drag and drop an image file or click to select
2. **Choose AI Enhancement**: Select from available AI editing options
3. **Preview Changes**: See real-time preview of your edits
4. **Download Result**: Save your enhanced image

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Image Processing**: Sharp
- **File Upload**: React Dropzone
- **Testing**: Jest & React Testing Library

## Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage

## Project Structure

```
ai-image-editor/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   └── components/
├── public/
├── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions, please open an issue on the repository.

# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a Next.js 15 AI-powered image editor application that allows users to upload images and edit them using natural language prompts. The app uses the Nano Banana AI model for image processing and features a modern React frontend with Tailwind CSS styling.

## Architecture

### Application Flow
1. **Upload Phase**: User uploads image via drag-and-drop → Image stored in `/public/uploads/` with UUID filename → Client receives upload confirmation
2. **Edit Phase**: User enters natural language prompt → Image + prompt sent to Nano Banana API → AI-edited image returned and saved → Results displayed with download option
3. **History**: Multiple edits of same image create separate files with `edited_` prefix

### Frontend Architecture
- **React 19** with Next.js 15 App Router (client-side rendering for interactive components)
- **State Management**: Component-level useState for upload/edit states, no external state library
- **Component Hierarchy**: `page.tsx` → `ImageUpload.tsx` + `PromptInput.tsx`
- **File Handling**: Uses `react-dropzone` for drag-and-drop, `URL.createObjectURL()` for client-side preview
- **Error Handling**: Centralized error state in main page component with user-friendly messages

### Backend Architecture
- **Next.js API Routes** in App Router pattern (`src/app/api/*/route.ts`)
- **File Processing**: Node.js fs/promises for synchronous file operations
- **AI Integration**: Axios-based HTTP client for Nano Banana API with 60s timeout
- **File Management**: UUID-based naming, automatic directory creation, base64 conversion for API

### Key Components
- **`ImageUpload.tsx`**: Drag-and-drop interface, file validation, image preview with remove option
- **`PromptInput.tsx`**: Multi-line textarea with Enter/Shift+Enter shortcuts, processing states, usage tips
- **`page.tsx`**: Main orchestrator managing upload/edit flow, error handling, results display

### API Endpoints
- **`POST /api/upload`**: Validates image files, creates unique filenames, stores in `/public/uploads/`
- **`POST /api/edit-image`**: Reads uploaded image, calls Nano Banana API, saves edited result

## Development Commands

### Development Server
```bash
npm run dev
```
- Uses Turbopack for faster development builds
- Runs on http://localhost:3000
- Hot reload enabled for instant code changes

### Production Build
```bash
npm run build    # Build for production
npm run start    # Start production server
```

### Code Quality
```bash
npm run lint     # Run ESLint with Next.js config
```
- Uses ESLint flat config (eslint.config.mjs)
- Includes Next.js TypeScript rules
- Run with `--fix` flag to auto-fix issues

### Testing (when implemented)
```bash
# Framework is ready for testing setup
npm test -- ImageUpload.test.tsx    # Run specific test file
npm test -- --watch                 # Watch mode
```

## Environment Setup

### Required Environment Variables
Create a `.env.local` file with:
```env
NANO_BANANA_API_URL=https://api.nanobanana.com/v1/edit
NANO_BANANA_API_KEY=your_api_key_here
```
**Note**: Without API key, the app runs in mock mode (returns original image)

### File System Requirements
- `public/uploads/` directory created automatically by upload API
- Requires write permissions for image storage
- Uploaded images accessible via `/uploads/{filename}` URL

## Key Development Patterns

### State Architecture
- **No external state management** - uses React useState throughout
- **Upload state**: `uploadedFile`, `uploadedImageUrl`, `uploadedFilename` in main page
- **Processing state**: `isProcessing` boolean prevents double-submissions
- **History state**: `editedImages` array stores all editing results with prompts

### Error Handling Strategy
- **API Routes**: Try-catch with structured JSON `{success, message}` responses
- **Client Side**: Centralized error state in page component with user-friendly messages
- **File Validation**: Occurs on both client (react-dropzone) and server (MIME type check)
- **Graceful Degradation**: Mock responses when AI API unavailable

### File Processing Pipeline
1. **Upload**: File → FormData → `/api/upload` → UUID filename → `public/uploads/`
2. **Edit Request**: filename + prompt → `/api/edit-image` → read file → base64 conversion
3. **AI Processing**: base64 + prompt → Nano Banana API → edited base64 response
4. **Save Result**: base64 → buffer → `edited_{uuid}.jpg` → return URL path

### Component Communication Pattern
- **Parent-to-Child**: Props for callbacks (`onImageUpload`, `onSubmit`) and state (`isProcessing`, `disabled`)
- **Child-to-Parent**: Callbacks for state updates and data flow
- **No prop drilling**: Direct parent-child communication only, no deeply nested props

## Technology Stack Details

### TypeScript Configuration
- **Path Mapping**: `@/*` resolves to `src/*` for clean imports
- **Strict Mode**: Enabled for better type safety
- **Target**: ES2017 for broad browser compatibility
- **Next.js Integration**: TypeScript plugin for optimal type checking and IntelliSense
- **Module Resolution**: Uses `bundler` strategy for modern build tools

### Styling System
- **Tailwind CSS 4**: Utility-first CSS framework
- **Design Tokens**: Uses Tailwind's built-in color palette and spacing scale
- **Responsive Design**: Mobile-first breakpoint system
- **Component Styling**: All styles defined inline with Tailwind classes
- **Interactive States**: Hover, focus, and disabled states using Tailwind modifiers
- **Animations**: CSS transforms and transitions for loading states and interactions

### Dependencies Overview
- **Core**: Next.js 15, React 19, TypeScript 5
- **File Handling**: react-dropzone, formidable, sharp (image processing)
- **HTTP Client**: Axios for AI API integration
- **Utilities**: UUID for unique filenames, Tailwind for styling
- **Build Tools**: Turbopack (dev), ESLint (linting), PostCSS (CSS processing)

## Working with this Codebase

### When Adding New Features
1. **New Components**: Create in `src/components/` with TypeScript interfaces
2. **New API Routes**: Add to `src/app/api/` following the `route.ts` pattern
3. **State Updates**: Extend existing useState patterns in main page component
4. **File Processing**: Follow the base64 conversion pattern for AI integration

### Common Development Tasks
- **Adding file types**: Update both client (`react-dropzone` accept) and server MIME validation
- **UI changes**: Modify Tailwind classes, check responsive breakpoints
- **API modifications**: Update both route handler and client-side fetch calls
- **Error handling**: Add to centralized error state in page component

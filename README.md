# ChatBot Application

A modern, ChatGPT-like application built with React, TypeScript, and Material-UI.

## Features

- **Authentication**: Sign in/Sign up pages with form validation
- **Toggleable Sidebars**: 
  - Parent sidebar with user info and navigation
  - Child sidebar with chat history management
- **Chat Interface**: Real-time messaging with AI responses
- **History Management**: Save, load, and clear chat history
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Beautiful, dynamic interface with Material-UI

## Tech Stack

- React 18
- TypeScript
- Material-UI (MUI)
- React Router
- Context API for state management
- date-fns for date formatting

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── LoginPage.tsx
│   │   └── RegisterPage.tsx
│   ├── chat/
│   │   └── ChatInterface.tsx
│   └── layout/
│       ├── MainLayout.tsx
│       ├── ParentSidebar.tsx
│       └── ChildSidebar.tsx
├── contexts/
│   ├── AuthContext.tsx
│   └── ChatContext.tsx
├── types/
│   └── index.ts
├── App.tsx
└── index.tsx
```

## Features Overview

### Authentication
- Clean sign-in and sign-up forms
- Form validation
- Persistent login state
- Logout functionality

### Main Application
- **Parent Sidebar**: User profile, settings, help, and logout
- **Child Sidebar**: Chat history with create, delete, and clear options
- **Chat Interface**: Message bubbles, typing indicators, and smooth scrolling
- **Responsive Design**: Adapts to different screen sizes

### Chat Features
- Real-time messaging simulation
- Message history persistence
- Chat creation and deletion
- Clear all history option
- Beautiful message bubbles with timestamps

## Customization

The application uses a custom Material-UI theme that can be easily modified in `src/App.tsx`. You can customize colors, typography, and component styles to match your preferences.

## Future Enhancements

- Real AI integration (OpenAI API)
- File upload support
- Message search functionality
- Dark mode toggle
- User preferences
- Export chat history

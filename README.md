# ALX Listing App

## Project Overview

The **ALX Listing App** is a modern Airbnb clone project designed to create a dynamic, responsive, and user-friendly property listing page. This foundational milestone establishes a well-organized and scalable codebase using Next.js, TypeScript, TailwindCSS, and ESLint, providing a solid starting point for building a full-featured property rental platform.

## Goals

- Build a production-ready Next.js application with TypeScript for type safety
- Create reusable, modular components following best practices
- Implement responsive and accessible UI design using TailwindCSS
- Establish a clean, maintainable folder structure for scalability
- Set up proper tooling for code quality and consistency

## Tech Stack

- **Framework**: Next.js 13+ (Pages Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Linting**: ESLint
- **Package Manager**: npm

## Project Structure

```
alx-listing-app/
├── components/           # Reusable React components
│   └── common/          # Common UI components
│       ├── Card.tsx     # Property card component
│       └── Button.tsx   # Reusable button component
├── constants/           # Application constants and configuration
│   └── index.ts        # Centralized constants (API URLs, UI text, etc.)
├── interfaces/          # TypeScript type definitions
│   └── index.ts        # Interface definitions (CardProps, ButtonProps, etc.)
├── pages/              # Next.js pages (routing)
│   ├── _app.tsx        # Custom App component
│   ├── _document.tsx   # Custom Document component
│   ├── index.tsx       # Home page
│   └── api/            # API routes
├── public/             # Static assets
│   └── assets/         # Project assets
│       ├── images/     # Image files
│       └── svg/        # SVG files
├── styles/             # Global styles
│   └── globals.css     # Global CSS with Tailwind directives
├── tailwind.config.js  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
├── next.config.ts      # Next.js configuration
├── eslint.config.mjs   # ESLint configuration
└── package.json        # Project dependencies and scripts
```

### Directory Purposes

#### `/components`
Contains all reusable React components organized by functionality:
- **`/common`**: Shared UI components like buttons, cards, inputs, etc.
- Components are built with TypeScript for type safety and prop validation

#### `/interfaces`
Centralized TypeScript interfaces and type definitions:
- `CardProps`: Properties for the Card component
- `ButtonProps`: Properties for the Button component
- Ensures type consistency across the application

#### `/constants`
Application-wide constants and configuration:
- API endpoints and URLs
- UI text and labels
- Navigation links
- Filter options and categories
- Prevents magic strings and centralizes configuration

#### `/public/assets`
Static assets organized by type:
- **`/images`**: Property images, user avatars, backgrounds, etc.
- **`/svg`**: Icon files and vector graphics
- Assets are publicly accessible and optimized for web delivery

## Features

### Reusable Components

#### Card Component
A versatile property card component that displays:
- Property image with hover effects
- Title and description
- Location information
- Price per night
- Rating with star icon
- Responsive design with smooth transitions

#### Button Component
A flexible button component with:
- Multiple variants (primary, secondary, outline)
- Three size options (small, medium, large)
- Hover and focus states
- Disabled state support
- Custom styling via className prop

## Getting Started

### Prerequisites

- Node.js 16+ installed on your machine
- npm or yarn package manager
- A code editor (VS Code recommended)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd alx-listing-app
```

2. Install dependencies:
```bash
npm install
```

### Running the Development Server

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

The page will automatically reload when you make changes to the code.

### Building for Production

Create an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

### Linting

Run ESLint to check for code quality issues:

```bash
npm run lint
```

## Configuration

### Tailwind CSS

The project uses Tailwind CSS for styling. Configuration is in `tailwind.config.js`:

- **Content paths**: Scans `pages/` and `components/` for class usage
- **Theme**: Extended with custom colors, fonts, and breakpoints as needed
- **Plugins**: Additional Tailwind plugins can be added here

### TypeScript

TypeScript configuration is in `tsconfig.json` with strict mode enabled for enhanced type safety.

### ESLint

ESLint is configured with Next.js recommended rules for maintaining code quality and consistency.

## Development Guidelines

### Component Development

1. Create components in the appropriate subdirectory under `/components`
2. Define TypeScript interfaces in `/interfaces/index.ts`
3. Use props destructuring with type annotations
4. Implement responsive design using Tailwind utility classes
5. Add hover and focus states for interactive elements

### Styling Conventions

- Use Tailwind utility classes for styling
- Follow mobile-first responsive design approach
- Maintain consistent spacing and sizing scales
- Use semantic color names from the Tailwind palette

### Code Quality

- Write type-safe code with TypeScript
- Use ESLint to catch potential issues
- Follow React best practices and hooks guidelines
- Keep components small and focused on a single responsibility
- Extract reusable logic into custom hooks

## Next Steps

Future enhancements planned for this project:

- Implement property listing page with filtering and search
- Add user authentication and authorization
- Create booking system with calendar integration
- Implement user profiles and reviews
- Add property detail pages with image galleries
- Integrate with a backend API for data management
- Implement state management (Redux/Context API)
- Add testing suite (Jest, React Testing Library)
- Optimize performance and SEO

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is part of the ALX Software Engineering Program.

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev/)

## Contact

For questions or feedback, please reach out through the ALX platform.

---

Built with ❤️ by ALX Students

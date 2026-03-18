# Drakenstein Performance Management System - Frontend

React 18 + TypeScript 5 + Vite 5 frontend application for the Drakenstein Municipality Performance Management System.

## Technology Stack

- **Framework**: React 18
- **Language**: TypeScript 5
- **Build Tool**: Vite 5
- **State Management**: Redux Toolkit 2
- **UI Library**: Material-UI 5
- **Routing**: React Router 7
- **HTTP Client**: Axios
- **Forms**: React Hook Form 7
- **Charts**: Chart.js + react-chartjs-2
- **Testing**: Vitest + React Testing Library

## Getting Started

### Prerequisites

- Node.js 20+ LTS
- npm 10+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Building

```bash
npm run build
```

### Testing

```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Linting

```bash
npm run lint
```

## Project Structure

```
frontend/
├── src/
│   ├── features/          # Feature-based modules
│   │   ├── auth/          # Authentication
│   │   ├── opms/          # Organizational Performance
│   │   ├── ipms/          # Individual Performance
│   │   ├── compliance/    # Compliance Management
│   │   └── reporting/     # Reports & Analytics
│   ├── components/        # Shared components
│   │   ├── layout/        # Layout components
│   │   ├── common/        # Reusable UI components
│   │   └── charts/        # Chart components
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API services
│   ├── store/             # Redux store
│   ├── routes/            # Routing configuration
│   ├── utils/             # Utility functions
│   ├── theme.ts           # Material-UI theme
│   ├── App.tsx            # Root component
│   └── main.tsx           # Entry point
├── public/                # Static assets
├── index.html             # HTML template
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies
```

## Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_BASE_URL=http://localhost:3001/api/v1
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run lint` - Lint code

## Code Quality

- **ESLint**: Configured with TypeScript and React rules
- **Prettier**: Code formatting
- **Husky**: Git hooks for pre-commit checks
- **lint-staged**: Run linters on staged files

## Contributing

1. Follow the TypeScript and React best practices
2. Write tests for new features
3. Ensure all tests pass before committing
4. Follow the established project structure
5. Use Material-UI components for consistency

## License

PROPRIETARY - Drakenstein Municipality

# Nest Commerce Frontend

Vite + React + TypeScript frontend for the NestJS e-commerce API. It uses Zustand for state, Zod for validation, axios for API access, and shadcn-style UI components.

## Quick Start

```bash
npm install
npm run dev
```

## API Configuration

The app expects the API at `http://localhost:3000`. Override with a Vite env var if needed:

```bash
VITE_API_BASE_URL=http://localhost:3000
```

## Included Pages

- Home overview with category and product cards.
- Users, Products, and Categories pages with create/update forms.
- Basic loading/error states and delete confirmations.

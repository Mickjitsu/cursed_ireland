# Cursed Ireland

A React application built with TypeScript and Vite.

## Getting started

```sh
npm install
npm run dev
```

Run `npm run build` to type-check and create a production build, or `npm run lint` to lint the project.

## Project structure

```text
public/          Static files served as-is
src/
  assets/        Imported images and other bundled assets
  components/    Shared UI components
  features/      Feature-specific modules
  hooks/         Shared React hooks
  lib/           Utilities and integrations
  pages/         Page-level components
  styles/        Global styles
  types/         Shared TypeScript types
  App.tsx        Root application component
  main.tsx       Application entry point
```

Keep feature-specific code together under `src/features/`; place reusable code in the shared directories.

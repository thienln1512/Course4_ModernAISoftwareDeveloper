The project pins **React 19.0.0** and **React DOM 19.0.0**. Both TypeScript type packages are also pinned to `19.0.0`.

The code uses **no deprecated React runtime APIs**. `StrictMode`, `useState`, `useRef`, `createRoot`, and `root.render` are all supported. [React API reference](https://react.dev/reference/react) · [React DOM `createRoot` reference](https://react.dev/reference/react-dom/client/createRoot)

The one type-level caveat is `FormEvent<HTMLFormElement>` in `src/App.tsx`. Newer React type definitions mark `FormEvent` as deprecated and provide `SubmitEvent` for form submissions. [DefinitelyTyped React definitions](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/master/types/react/index.d.ts#L2053-L2059)
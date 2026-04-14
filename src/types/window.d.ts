// Type declarations for global window properties
declare global {
  interface Window {
    __jyotishLoadTimeout?: ReturnType<typeof setTimeout>;
  }
}

export {};

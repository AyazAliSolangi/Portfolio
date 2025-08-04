declare module 'react-typed' {
  import { ComponentType } from 'react';

  interface TypedProps {
    strings: string[];
    typeSpeed?: number;
    backSpeed?: number;
    loop?: boolean;
    startDelay?: number;
    backDelay?: number;
    [key: string]: any; // Allow additional props
  }

  export const Typed: ComponentType<TypedProps>;
}

'use client';

import * as React from 'react';

/*
 * A small guard for WebGL effects (copied from Avox with its own SafeBox
 * swapped for this): when the browser has no WebGL2, or the effect throws,
 * the fallback shows instead and the page carries on.
 */

type EffectBoxProps = {
  readonly name: string;
  readonly requires?: readonly 'webgl2'[];
  readonly decorative?: boolean;
  readonly fallback?: React.ReactNode;
  readonly fallbackClassName?: string;
  readonly children: React.ReactNode;
};

// Checked once per page: every probe is a real WebGL context, and browsers keep only about 16 at a time.
let webgl2Support: boolean | null = null;

function hasWebGL2(): boolean {
  if (webgl2Support !== null) return webgl2Support;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    webgl2Support = Boolean(gl);
    // Hand the probe's context straight back so it never pushes out a live effect.
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webgl2Support = false;
  }
  return webgl2Support;
}

class Boundary extends React.Component<
  { readonly name: string; readonly fallback: React.ReactNode; readonly children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`[${this.props.name}] effect stopped, showing the still version`, error);
    }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function EffectBox({ name, requires, fallback, fallbackClassName, children }: EffectBoxProps) {
  const [supported, setSupported] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    setSupported(requires?.includes('webgl2') ? hasWebGL2() : true);
  }, [requires]);

  const still = fallback ?? <div className={fallbackClassName} aria-hidden="true" />;

  if (supported !== true) return <>{still}</>;
  return (
    <Boundary name={name} fallback={still}>
      {children}
    </Boundary>
  );
}

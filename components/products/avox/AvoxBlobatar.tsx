'use client';

import * as React from 'react';
import { Blobatar } from '@blobatar/react';
import type { Expression } from 'blobatar';
import { happy, idle, love, sleepy, surprised, thinking, unsure, wink } from 'blobatar/expression';
import 'blobatar/motion.css';

/*
 * Avox's Blobatar faces (copied from Avox's BlobatarAvatar, trimmed to what
 * this page needs). Each name always gets the same face; shapes and moods
 * are the same values Avox uses. Animated faces fall back to the still one
 * if anything goes wrong.
 */

export const MOODS = { happy, idle, love, sleepy, surprised, thinking, unsure, wink } as const;
export type MoodName = keyof typeof MOODS;

// Blobatar's own shape positions (Avox `BLOBATAR_SHAPE_POSITION`).
const SHAPE = {
  round: 0.11,
  organic: 0.35,
  boxy: 0.54,
  capsule: 0.65,
  cloud: 0.825,
  droplet: 0.8875,
  hexagon: 0.9325,
  sun: 0.965,
} as const;
export type ShapeName = keyof typeof SHAPE;

class StillOnError extends React.Component<{ fallback: React.ReactNode; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function AvoxBlobatar({
  name,
  size = 40,
  mood,
  shape,
  hue,
  animate,
  className,
}: {
  readonly name: string;
  readonly size?: number;
  readonly mood?: MoodName;
  readonly shape?: ShapeName;
  readonly hue?: number;
  readonly animate?: 'hover' | 'always';
  readonly className?: string;
}) {
  const expression: Expression | undefined = mood ? MOODS[mood] : undefined;
  const traits = React.useMemo(() => (shape ? { shape: SHAPE[shape] } : undefined), [shape]);
  const still = <Blobatar name={name} size={size} className={className} hue={hue} expression={expression} traits={traits} />;
  if (!animate) return still;
  return (
    <StillOnError fallback={still}>
      <Blobatar name={name} size={size} className={className} hue={hue} expression={expression} traits={traits} animate={animate} />
    </StillOnError>
  );
}

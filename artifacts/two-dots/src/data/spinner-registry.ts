import { type ComponentType } from 'react';

import Breathe from '@/spinners/breathe';
import Chase from '@/spinners/chase';
import Gravity from '@/spinners/gravity';
import Heartbeat from '@/spinners/heartbeat';
import Jazz from '@/spinners/jazz';
import Magnetic from '@/spinners/magnetic';
import Mirror from '@/spinners/mirror';
import Orbit from '@/spinners/orbit';
import Pendulum from '@/spinners/pendulum';
import Relay from '@/spinners/relay';
import Shy from '@/spinners/shy';
import Skip from '@/spinners/skip';
import Telepathy from '@/spinners/telepathy';
import Tug from '@/spinners/tug';
import Wobble from '@/spinners/wobble';
import breatheCode from '@/spinners/breathe.tsx?raw';
import chaseCode from '@/spinners/chase.tsx?raw';
import gravityCode from '@/spinners/gravity.tsx?raw';
import heartbeatCode from '@/spinners/heartbeat.tsx?raw';
import jazzCode from '@/spinners/jazz.tsx?raw';
import magneticCode from '@/spinners/magnetic.tsx?raw';
import mirrorCode from '@/spinners/mirror.tsx?raw';
import orbitCode from '@/spinners/orbit.tsx?raw';
import pendulumCode from '@/spinners/pendulum.tsx?raw';
import relayCode from '@/spinners/relay.tsx?raw';
import shyCode from '@/spinners/shy.tsx?raw';
import skipCode from '@/spinners/skip.tsx?raw';
import telepathyCode from '@/spinners/telepathy.tsx?raw';
import tugCode from '@/spinners/tug.tsx?raw';
import wobbleCode from '@/spinners/wobble.tsx?raw';

import { SPINNER_METADATA, type Spinner } from '@/data/spinners';

type LoaderComponent = ComponentType<{ paused?: boolean }>;

const COMPONENTS: Record<string, LoaderComponent> = {
  chase: Chase,
  shy: Shy,
  gravity: Gravity,
  orbit: Orbit,
  telepathy: Telepathy,
  tug: Tug,
  heartbeat: Heartbeat,
  jazz: Jazz,
  mirror: Mirror,
  breathe: Breathe,
  magnetic: Magnetic,
  wobble: Wobble,
  relay: Relay,
  pendulum: Pendulum,
  skip: Skip,
};

export const SPINNER_CODE: Record<string, string> = {
  chase: chaseCode,
  shy: shyCode,
  gravity: gravityCode,
  orbit: orbitCode,
  telepathy: telepathyCode,
  tug: tugCode,
  heartbeat: heartbeatCode,
  jazz: jazzCode,
  mirror: mirrorCode,
  breathe: breatheCode,
  magnetic: magneticCode,
  wobble: wobbleCode,
  relay: relayCode,
  pendulum: pendulumCode,
  skip: skipCode,
};

export type SpinnerWithComponent = Spinner & { Component: LoaderComponent };

export const SPINNERS: SpinnerWithComponent[] = SPINNER_METADATA.map((spinner) => ({
  ...spinner,
  Component: COMPONENTS[spinner.name],
}));
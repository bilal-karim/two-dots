export type Tag = 'calm' | 'playful' | 'rhythmic' | 'tension';
export type UseCase = 'loading' | 'thinking';
export type Spinner = {
  name: string;
  description: string;
  tags: Tag[];
  useCases: UseCase[];
  useCaseNotes: Record<UseCase, string>;
};

export type MomentId = 'page-loading' | 'saving' | 'ai-thinking' | 'connection-recovery' | 'success-handoff';
export type Moment = {
  id: MomentId;
  label: string;
  description: string;
  spinners: string[];
};

export const SPINNER_METADATA: Spinner[] = [
  { name: 'chase', description: 'always closing, never catching', tags: ['rhythmic', 'tension'], useCases: ['thinking'], useCaseNotes: { loading: 'refreshing a list while the next result is nearly ready.', thinking: 'an agent is searching several paths before committing.' } },
  { name: 'shy', description: 'almost, almost — nope', tags: ['playful', 'calm'], useCases: ['loading'], useCaseNotes: { loading: 'a small UI element is waiting for a brief response.', thinking: 'an agent is considering an answer before it speaks.' } },
  { name: 'gravity', description: 'what goes up...', tags: ['tension', 'rhythmic'], useCases: ['thinking'], useCaseNotes: { loading: 'a result is assembling after a short, visible wait.', thinking: 'an agent is working through a harder, multi-step task.' } },
  { name: 'orbit', description: 'one anchor, one explorer', tags: ['calm', 'rhythmic'], useCases: ['loading'], useCaseNotes: { loading: 'background content is syncing without interrupting the flow.', thinking: 'an agent is circling the context for the right next move.' } },
  { name: 'telepathy', description: 'connected without touching', tags: ['calm'], useCases: ['loading', 'thinking'], useCaseNotes: { loading: 'two connected surfaces are catching up in the background.', thinking: 'an agent is connecting signals across your request.' } },
  { name: 'tug', description: 'the space between you has weight', tags: ['tension', 'playful'], useCases: ['thinking'], useCaseNotes: { loading: 'a handoff is in progress between two pieces of work.', thinking: 'an agent is weighing two possible directions.' } },
  { name: 'heartbeat', description: 'lub-dub, pause, repeat', tags: ['rhythmic', 'tension'], useCases: ['loading', 'thinking'], useCaseNotes: { loading: 'a live update is arriving in a steady rhythm.', thinking: 'an agent is checking in as it works through the task.' } },
  { name: 'jazz', description: 'off-beat but in sync', tags: ['playful', 'rhythmic'], useCases: ['thinking'], useCaseNotes: { loading: 'a playful product moment has a short delay.', thinking: 'an agent is exploring ideas with creative energy.' } },
  { name: 'mirror', description: 'your move', tags: ['calm'], useCases: ['loading'], useCaseNotes: { loading: 'a response is mirroring a change elsewhere in the interface.', thinking: 'an agent is reflecting on what you just shared.' } },
  { name: 'breathe', description: 'in. out. still here.', tags: ['calm'], useCases: ['loading', 'thinking'], useCaseNotes: { loading: 'a calm wait keeps the interface feeling unhurried.', thinking: 'an agent is pausing to formulate a thoughtful response.' } },
  { name: 'magnetic', description: 'repel, resist, snap', tags: ['tension'], useCases: ['thinking'], useCaseNotes: { loading: 'a stronger action is settling into place.', thinking: 'an agent is closing in on a decisive next step.' } },
  { name: 'wobble', description: 'uncertain but together', tags: ['playful'], useCases: ['loading'], useCaseNotes: { loading: 'a lightweight interaction is resolving with personality.', thinking: 'an agent is testing an idea before it settles.' } },
  { name: 'relay', description: 'one fades so the other can shine', tags: ['rhythmic', 'calm'], useCases: ['loading', 'thinking'], useCaseNotes: { loading: 'background work is moving smoothly from one step to the next.', thinking: 'an agent is handing work between connected steps.' } },
  { name: 'pendulum', description: 'tick. tock. watching.', tags: ['rhythmic', 'tension'], useCases: ['thinking'], useCaseNotes: { loading: 'a recurring task is moving through a predictable wait.', thinking: 'an agent is comparing options back and forth.' } },
  { name: 'skip', description: 'gravity is a suggestion', tags: ['playful', 'rhythmic'], useCases: ['loading'], useCaseNotes: { loading: 'a fast, casual update is about to land.', thinking: 'an agent is moving quickly through a simple request.' } },
];

export const ALL_TAGS: Tag[] = ['calm', 'playful', 'rhythmic', 'tension'];

export const USE_CASES: Array<{ value: UseCase; label: string }> = [
  { value: 'loading', label: 'loading' },
  { value: 'thinking', label: 'agent thinking' },
];

export const MOMENTS: Moment[] = [
  {
    id: 'page-loading',
    label: 'page loading',
    description: 'First paint, route transitions, or full-screen waits. Use calm, effortless motion that says "almost there" without adding anxiety.',
    spinners: ['orbit', 'breathe', 'relay', 'mirror', 'skip'],
  },
  {
    id: 'saving',
    label: 'saving',
    description: 'Confirming that work is being preserved. Motion should feel trustworthy and steady — reliable enough to put the user at ease.',
    spinners: ['heartbeat', 'relay', 'telepathy', 'pendulum'],
  },
  {
    id: 'ai-thinking',
    label: 'AI thinking',
    description: 'The model is working on a response. Use deliberate, curious motion that signals active effort without feeling frantic or mechanical.',
    spinners: ['chase', 'gravity', 'pendulum', 'tug', 'magnetic', 'jazz'],
  },
  {
    id: 'connection-recovery',
    label: 'connection recovery',
    description: 'The app is offline or retrying. Motion should feel patient and calm — persistent but never panicked.',
    spinners: ['breathe', 'orbit', 'telepathy', 'wobble'],
  },
  {
    id: 'success-handoff',
    label: 'success handoff',
    description: 'Wrapping up and returning control to the user. Motion should feel light and resolving — a small celebration before it disappears.',
    spinners: ['skip', 'jazz', 'relay', 'wobble', 'shy'],
  },
];

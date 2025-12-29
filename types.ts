
export interface Stain {
  id: string;
  size: number;
  x: number;
  y: number;
  opacity: number;
  scale: number;
}

export enum SaveStatus {
  ABSORBING = 'Absorbing...',
  BLEEDING = 'Bleeding into paper...',
  DRIED = 'Dried & Saved.',
  ASH = 'Ash.'
}

export type LinkKind = 'info' | 'form' | 'appointment' | 'doctor' | 'psych' | 'video';

export interface OutLink {
  kind: LinkKind;
  title: string;
  sub?: string;
  url: string;
}

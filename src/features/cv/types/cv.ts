export type CVLang = 'local' | 'en';

export interface CVState {
  answers: string[];
  lang: CVLang;
  text: string;
  setAnswer: (i: number, value: string) => void;
  setLang: (lang: CVLang) => void;
  setText: (text: string) => void;
  clear: () => void;
}

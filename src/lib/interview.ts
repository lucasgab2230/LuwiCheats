import type { Locale } from '../i18n/ui';

export interface InterviewQuestion {
  id: string;
  level: string;
  pt: { question: string; answer: string };
  en: { question: string; answer: string };
  es: { question: string; answer: string };
}

export interface InterviewFile {
  slug: string;
  title: string;
  category: Record<Locale, string>;
  questions: InterviewQuestion[];
}

const modules = import.meta.glob<{ default: InterviewFile }>('../data/interview/*.json', {
  eager: true,
});

/** Tecnologias com perguntas de entrevista cadastradas, em ordem alfabética. */
export const interviewFiles: InterviewFile[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.title.localeCompare(b.title));

const bySlug = new Map(interviewFiles.map((f) => [f.slug, f]));

/** Arquivo de perguntas de um cheatsheet, se existir. */
export function interviewFileFor(slug: string): InterviewFile | undefined {
  return bySlug.get(slug);
}

/**
 * Chave estável da categoria (derivada do nome em português), usada nos
 * parâmetros de URL do treino para funcionar igual nos três idiomas.
 */
export function categoryKey(file: InterviewFile): string {
  return file.category.pt
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

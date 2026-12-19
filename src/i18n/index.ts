import type { CollectionEntry } from 'astro:content';
import translations from './fr.json';

export function localize(project: CollectionEntry<'projects'>, french: boolean) {
  if (!french) return project;
  const copy = translations[project.id as keyof typeof translations];
  if (!copy) throw new Error('Missing French copy for ' + project.id);
  const { label, ...fields } = copy;
  return { ...project, data: { ...project.data, ...fields,
    source: { ...project.data.source, label } } };
}

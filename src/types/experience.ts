import type { Company } from './company';
import type { Project } from './project';

export type Experience = {
  company: Company;
  projects: Project[];
  breakAfter?: boolean;
};

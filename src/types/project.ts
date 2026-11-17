import type { Responsibility } from "./responsibility";

export type Project = {
  clientName: string;
  responsibilities: Responsibility[];
  skills?: string[];
};

import type { ComponentType } from "react";

export interface ExerciseMeta {
  id: string;
  title: string;
  summary: string;
  component: ComponentType;
}

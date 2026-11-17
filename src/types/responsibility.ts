type Emphasis = [start: number, end: number];

export type Responsibility = {
  text: string;
  emphasis?: Emphasis[];
};

export enum TextStyle {
  NORMAL,
  EMPHASIZED,
}

export type Part = {
  text: string;
  style?: TextStyle;
};

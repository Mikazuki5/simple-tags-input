import { ChangeEvent } from "react";

export interface IInputTags {
  values: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onEnterChange: () => void;
  onSubmit: () => void;
}
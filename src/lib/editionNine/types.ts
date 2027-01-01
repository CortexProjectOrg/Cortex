export interface EditionNineContentUpgrade {
  lemmaSection: string;
  exercise: string;
  reflectionPrompts?: string[];
  theoryFix?: (theory: string) => string;
}

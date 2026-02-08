export type Vec2 = [number, number];
export type Mat2 = [Vec2, Vec2];

export type OperationKey = "applyA" | "applyB" | "addAB" | "multiplyAB" | "multiplyBA";

export interface ProofMethod {
  title: string;
  strategy: string;
  steps: string[];
}

export interface Lesson {
  id: string;
  title: string;
  shortBlurb: string;
  overview: string;
  notation: string;
  visual: string;
  theorem: string;
  defaultOperation: OperationKey;
  exampleA: Mat2;
  exampleB: Mat2;
  exampleVector: Vec2;
  proofs: ProofMethod[];
}

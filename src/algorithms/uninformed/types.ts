export interface AlgorithmStep {
  visited: Uint8Array;
  frontier: Uint8Array;
  currentNode: number | null; // 1D index
  path: number[] | null; // Array of 1D indices
  isFinished: boolean;
}

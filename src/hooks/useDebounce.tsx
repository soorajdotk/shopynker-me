import { type DependencyList, useEffect } from "react";
import useTimeoutFn, { type TimeoutFn } from "./useTimeoutFn";

export type UseDebounceReturn = [() => boolean | null, () => void];

export default function useDebounce(
  fn: TimeoutFn,
  ms: number = 0,
  deps: DependencyList = []
): UseDebounceReturn {
  const [isReady, cancel, reset] = useTimeoutFn(fn, ms);

  useEffect(() => {
    reset();
  }, 
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [reset, ...deps]);

  return [isReady, cancel];
}

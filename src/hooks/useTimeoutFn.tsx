import { useCallback, useEffect, useRef } from "react";

export type TimeoutFn = () => void;

export type UseTimeoutFnReturn = [
  () => boolean | null,
  () => void,
  () => void
];

export default function useTimeoutFn(
  fn: TimeoutFn,
  ms: number = 0
): UseTimeoutFnReturn {
  const ready = useRef<boolean | null>(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const callback = useRef(fn);

  // stable ready getter
  const isReady = useCallback(() => ready.current, []);

  // set timeout
  const set = useCallback(() => {
    ready.current = false;

    if (timeout.current) {
      clearTimeout(timeout.current);
    }

    timeout.current = setTimeout(() => {
      ready.current = true;
      callback.current();
    }, ms);
  }, [ms]);

  // clear timeout
  const clear = useCallback(() => {
    ready.current = null;

    if (timeout.current) {
      clearTimeout(timeout.current);
    }
  }, []);

  // update callback when fn changes
  useEffect(() => {
    callback.current = fn;
  }, [fn]);

  // run on mount, cleanup on unmount
  useEffect(() => {
    set();
    return () => clear();
  }, [set, clear]);

  return [isReady, clear, set];
}

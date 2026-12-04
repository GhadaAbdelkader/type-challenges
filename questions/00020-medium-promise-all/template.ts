type UnwrapPromise<T> = T extends PromiseLike<infer U>
  ? UnwrapPromise<U>
  : T

declare function PromiseAll<T extends readonly any[]>(
  values: readonly [...T]
): Promise<{
  [P in keyof T]: UnwrapPromise<T[P]>
}>

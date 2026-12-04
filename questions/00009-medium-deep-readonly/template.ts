type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends Record<string, any> | readonly any[]
    ? T[P] extends (...args: any[]) => any
      ? T[P]
      : DeepReadonly<T[P]>
    : T[P]
}

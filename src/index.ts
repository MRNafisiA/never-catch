type Ok<V> = { ok: true; value: V };
type Err<E> = { ok: false; error: E };
type Result<V, E> = Ok<V> | Err<E>;

type UnwrapOK<T> = T extends Ok<infer U> ? U : never;
type UnwrapErr<T> = T extends Err<infer U> ? U : never;

const ok = <V>(value: V): Ok<V> => ({ ok: true, value });
const err = <E>(error: E): Err<E> => ({ ok: false, error });

export { err, ok };
export type { Err, UnwrapErr, Ok, UnwrapOK, Result };

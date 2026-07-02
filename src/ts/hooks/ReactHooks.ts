import type { Context, Usable } from 'react';
import React from 'react';

export type StartTransitionOptions = { name?: string };

type BasicStateAction<S> = ((state: S) => S) | S;
type Dispatch<A> = (action: A) => void;

declare const __DEV__: boolean;

const { ReactSharedInternals } = (React as any).__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;

const resolveDispatcher = () => (ReactSharedInternals.H === null && __DEV__ && console.error('Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.'), ReactSharedInternals.H);

const withDispatcher = <R>(fn: (dispatcher: any) => R): R => fn(resolveDispatcher());

export const getCacheForType = <T>(resourceType: () => T): T => withDispatcher((d) => d.getCacheForType(resourceType));

export const useContext = <T>(Context: Context<T>): T => withDispatcher((d) => d.useContext(Context));

export const useState = <S>(initialState: (() => S) | S): [S, Dispatch<BasicStateAction<S>>] => withDispatcher((d) => d.useState(initialState));

export const useReducer = <S, I, A>(reducer: (state: S, action: A) => S, initialArg: I, init?: (arg: I) => S): [S, Dispatch<A>] => withDispatcher((d) => d.useReducer(reducer, initialArg, init));

export const useRef = <T>(initialValue: T): { current: T } => withDispatcher((d) => d.useRef(initialValue));

export const useEffect = (create: () => (() => void) | void, deps: Array<unknown> | void | null): void => withDispatcher((d) => d.useEffect(create, deps));

export const useInsertionEffect = (create: () => (() => void) | void, deps: Array<unknown> | void | null): void => withDispatcher((d) => d.useInsertionEffect(create, deps));

export const useLayoutEffect = (create: () => (() => void) | void, deps: Array<unknown> | void | null): void => withDispatcher((d) => d.useLayoutEffect(create, deps));

export const useCallback = <T>(callback: T, deps: Array<unknown> | void | null): T => withDispatcher((d) => d.useCallback(callback, deps));

export const useMemo = <T>(create: () => T, deps: Array<unknown> | void | null): T => withDispatcher((d) => d.useMemo(create, deps));

export const useImperativeHandle = <T>(ref: { current: T | null } | ((inst: T | null) => unknown) | null | void, create: () => T, deps: Array<unknown> | void | null): void => withDispatcher((d) => d.useImperativeHandle(ref, create, deps));

export const useDebugValue = <T>(value: T, formatterFn?: (value: T) => unknown): void => withDispatcher((d) => d.useDebugValue(value, formatterFn));

export const useTransition = (): [boolean, (callback: () => void, options?: StartTransitionOptions) => void] => withDispatcher((d) => d.useTransition());

export const useDeferredValue = <T>(value: T, initialValue?: T): T => withDispatcher((d) => d.useDeferredValue(value, initialValue));

export const useId = (): string => withDispatcher((d) => d.useId());

export const useSyncExternalStore = <T>(subscribe: (onStoreChange: () => void) => () => void, getSnapshot: () => T, getServerSnapshot?: () => T): T => withDispatcher((d) => d.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot));

export const useCacheRefresh = (): (<T>(refreshFn?: (() => T) | null, cacheKey?: T) => void) => withDispatcher((d) => d.useCacheRefresh());

export const use = <T>(usable: Usable<T>): T => withDispatcher((d) => d.use(usable));

export const useMemoCache = (size: number): Array<unknown> => withDispatcher((d) => d.useMemoCache(size));

export const useEffectEvent = <Args extends any[], F extends (...args: Args) => unknown>(callback: F): F => withDispatcher((d) => d.useEffectEvent(callback));

export const useOptimistic = <S, A>(passthrough: S, reducer?: ((state: S, action: A) => S) | null): [S, (action: A) => void] => withDispatcher((d) => d.useOptimistic(passthrough, reducer));

export const useActionState = <S, P>(action: (state: Awaited<S>, payload: P) => S, initialState: Awaited<S>, permalink?: string): [Awaited<S>, (payload: P) => void, boolean] => withDispatcher((d) => d.useActionState(action, initialState, permalink));

import { useCallback, useState } from 'react';

/**
 * useLocalStorage
 * -----------------------------------------------------------------------
 * A small wrapper hook around window.localStorage that behaves like
 * useState but persists the value under the given key.
 *
 * Reading is done lazily (only once, on mount) so we don't hit
 * localStorage on every render.
 * -----------------------------------------------------------------------
 * @param {string} key
 * @param {*} initialValue
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.warn(`useLocalStorage: failed to read key "${key}"`, error);
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value) => {
      try {
        setStoredValue((prev) => {
          const valueToStore = value instanceof Function ? value(prev) : value;
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
          return valueToStore;
        });
      } catch (error) {
        // eslint-disable-next-line no-console
        console.warn(`useLocalStorage: failed to write key "${key}"`, error);
      }
    },
    [key]
  );

  const clearValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.warn(`useLocalStorage: failed to clear key "${key}"`, error);
    }
  }, [key, initialValue]);

  return [storedValue, setValue, clearValue];
}

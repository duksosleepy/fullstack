// JSON traversal utilities for Kysely
// This file can be used for custom JSON handling if needed

export function traverseJson<T>(obj: T, callback: (value: unknown, key: string, parent: unknown) => void): void {
  function traverse(value: unknown, key: string, parent: unknown) {
    callback(value, key, parent);

    if (value && typeof value === "object") {
      Object.entries(value).forEach(([k, v]) => {
        traverse(v, k, value);
      });
    }
  }

  traverse(obj, "", null);
}

declare global {
  // eslint-disable-next-line no-var, @typescript-eslint/no-explicit-any
  var __prisma_remember: Map<string, any>;
}

export function remember<T>(name: string, getValue: () => T): T {
  if (!globalThis.__prisma_remember) {
    globalThis.__prisma_remember = new Map();
  }

  if (!globalThis.__prisma_remember.has(name)) {
    globalThis.__prisma_remember.set(name, getValue());
  }

  return globalThis.__prisma_remember.get(name);
}

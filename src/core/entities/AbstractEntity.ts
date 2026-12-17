export type EntityData = object;

export default abstract class AbstractEntity<T extends EntityData> {
  constructor(public data: T, ignoreMapping = [] as string[]) {
    Object.keys(data).forEach((key) => {
      if (!ignoreMapping.includes(key)) {
        Object.defineProperty(this, key, {
          get: () => this.data[key as keyof T],
          set: (val) => { this.data[key as keyof T] = val; },
        });
      }
    });
  }
}

export type EntityInstance<T extends EntityData> = AbstractEntity<T> & T;

export function createEntity<T extends EntityData>() {
  return AbstractEntity as new (
    data: T,
    ignoreMapping?: string[],
  ) => EntityInstance<T>;
}

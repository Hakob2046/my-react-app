function identity<T>(value: T): T {
  return value;
}

const str = identity<string>("Hello TypeScript");
const num = identity<number>(123);
const arr = identity<number[]>([1, 2, 3]);

console.log(str, num, arr);

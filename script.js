function deepCopy(obj, copies = []) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  const foundIndex = copies.findIndex((item) => item.original === obj);
  if (foundIndex >= 0) {
    return copies[foundIndex].copy;
  }

  if (obj instanceof Date) {
    const copy = new Date(obj);
    copies.push({ original: obj, copy });
    return copy;
  }

  if (obj instanceof Set) {
    const copy = new Set();
    copies.push({ original: obj, copy });
    obj.forEach((value) => {
      copy.add(deepCopy(value, copies));
    });
    return copy;
  }

  if (obj instanceof Map) {
    const copy = new Map();
    copies.push({ original: obj, copy });
    obj.forEach((value, key) => {
      copy.set(deepCopy(key, copies), deepCopy(value, copies));
    });
    return copy;
  }

  if (Array.isArray(obj)) {
    const copy = [];
    copies.push({ original: obj, copy });
    for (let i = 0; i < obj.length; i++) {
      copy[i] = deepCopy(obj[i], copies);
    }
    return copy;
  }

  const proto = Object.getPrototypeOf(obj);
  const copy = Object.create(proto);
  copies.push({ original: obj, copy });

  const allKeys = [
    ...Object.getOwnPropertyNames(obj),
    ...Object.getOwnPropertySymbols(obj),
  ];

  for (const key of allKeys) {
    const descriptor = Object.getOwnPropertyDescriptor(obj, key);
    if (descriptor) {
      if ("value" in descriptor) {
        descriptor.value = deepCopy(descriptor.value, copies);
      }
      Object.defineProperty(copy, key, descriptor);
    }
  }

  return copy;
}

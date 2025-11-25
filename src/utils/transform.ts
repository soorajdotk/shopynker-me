export function toNullIfEmpty(value: unknown): string | null {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed === "" ? null : trimmed;
  }
  return null;
}

// Instead of toUndefinedIFEmpty, create this function:
export const toNullIfEmptyEdit = (value: unknown, originalValue: unknown) => {
  if (originalValue === "" || originalValue === undefined || originalValue === null) {
    return null;
  }
  return value;
};

export const toNumber = (value: string): number | undefined => {
  const number = parseInt(value);
  if (!number) return undefined;

  return number;
};

export function toUndefinedIFEmpty(value: unknown): string | undefined {
  if(typeof value == "string"){
    const trimmed  =value.trim();
    return trimmed === "" ? undefined : trimmed
  }
  return undefined
}
export function toNullIfEmpty(value: unknown): string | null {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed === "" ? null : trimmed;
  }
  return null;
}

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
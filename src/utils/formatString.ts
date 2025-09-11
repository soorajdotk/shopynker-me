export function formatString(input: string): string {
  if (!input) return "";

  return (
    input
      // Remove special characters except spaces
      .replace(/[^a-zA-Z0-9 ]/g, " ")
      // Split into words
      .split(" ")
      // Filter out empty strings (in case of multiple spaces)
      .filter(Boolean)
      // Capitalize each word
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      // Join back into a string
      .join(" ")
  );
}

export function extractNumberFromWhatsappUrl(input: string): string {
  if (!input) return "";

  return input.split("/").slice(-1)[0];
}

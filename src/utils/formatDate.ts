
export function formatToYYYYMMDD(dateString: string): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return ""; 
  return date.toISOString().split("T")[0];
}


export function formatToDDMMYYYY(dateString: string): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return ""; 

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Month is 0-based
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
}

export const getFullName = (firstName: string, lastName?: string | null) => {
  if (!lastName) return capitalizeFirstLetterOfEachWord(firstName);
  return capitalizeFirstLetterOfEachWord(`${firstName} ${lastName}`);
};

export const capitalizeFirstLetter = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const capitalizeFirstLetterOfEachWord = (str: string) => {
  return str
    .split(" ")
    .map((word) => capitalizeFirstLetter(word))
    .join(" ");
};

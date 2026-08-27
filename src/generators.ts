function generateRandomPassword(length: number = 12): string {
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  return password;
}

console.log("Generated password: " + generateRandomPassword());
console.log(
  "Generated password with custom length: " + generateRandomPassword(16),
);

/**
 * Generates a random Czech first name based on the provided gender.
 *
 * @param gender - The gender used to select from male or female name lists.
 * @returns A random Czech first name.
 */
function generateRandomCzechFirstName(gender: "male" | "female"): string {
  const maleNames = ["Jan", "Petr", "Josef", "Martin", "Tomáš"];
  const femaleNames = ["Jana", "Petra", "Marie", "Martina", "Tereza"];
  const names = gender === "male" ? maleNames : femaleNames;
  const randomIndex = Math.floor(Math.random() * names.length);
  return names[randomIndex];
}

/**
 * Generates a random Czech last name based on the provided gender.
 *
 * @param gender - The gender used to select from male or female last name lists.
 * @returns A random Czech last name.
 */
function generateRandomCzechLastName(gender: "male" | "female"): string {
  const maleLastNames = ["Novák", "Svoboda", "Dvořák", "Černý", "Procházka"];
  const femaleLastNames = [
    "Nováková",
    "Svobodová",
    "Dvořáková",
    "Černá",
    "Procházková",
  ];
  const lastNames = gender === "male" ? maleLastNames : femaleLastNames;
  const randomIndex = Math.floor(Math.random() * lastNames.length);
  return lastNames[randomIndex];
}

console.log(
  "Random Czech male first name: " + generateRandomCzechFirstName("male"),
);
console.log(
  "Random Czech female first name: " + generateRandomCzechFirstName("female"),
);
console.log(
  "Random Czech male last name: " + generateRandomCzechLastName("male"),
);
console.log(
  "Random Czech female last name: " + generateRandomCzechLastName("female"),
);

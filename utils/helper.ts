export function getInitials(first_name?: string, last_name?: string) {
  if (!first_name || !last_name) return "";

  return `${first_name.charAt(0)}${last_name.charAt(0)}`;
}

export function formatPhoneNumber(phoneNumber?: string) {
  if (!phoneNumber) return "";

  // Remove any non-digit characters
  const digitsOnly = phoneNumber.replace(/\D/g, "");

  // Split into groups of 3 and join with spaces
  return digitsOnly.match(/.{1,3}/g)?.join(" ") || "";
}

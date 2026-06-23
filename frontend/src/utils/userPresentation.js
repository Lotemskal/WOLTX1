export function getUserDisplayName(user) {
  if (!user) return "";
  return user.fullName?.trim() || user.username?.trim() || "Signed in user";
}

export function getUserInitial(user) {
  const displayName = getUserDisplayName(user);
  return displayName ? displayName[0].toUpperCase() : "?";
}


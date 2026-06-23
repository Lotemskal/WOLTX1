export function isUsernameValid(username) {
  return typeof username === "string" && username.trim().length >= 3;
}

export function isPasswordValid(password) {
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    /[a-zA-Z]/.test(password) &&
    /\d/.test(password)
  );
}

export function doPasswordsMatch(password, confirmation) {
  return confirmation.length > 0 && confirmation === password;
}

export function isFullNameValid(fullName) {
  return typeof fullName === "string" && fullName.trim().length >= 2;
}

export function isPhoneValid(phone) {
  return typeof phone === "string" && /^\d{10}$/.test(phone);
}

export function isAddressValid(address) {
  return typeof address === "string" && address.trim().length >= 3;
}

export function isLoginFormValid(username, password) {
  return username.trim().length > 0 && password.length > 0;
}

export function createRegistrationValidators(password) {
  return {
    username: isUsernameValid,
    password: isPasswordValid,
    confirmPassword: (confirmation) =>
      doPasswordsMatch(password, confirmation),
    fullName: isFullNameValid,
    phone: isPhoneValid,
    address: isAddressValid
  };
}

export function clampImagePosition(value) {
  return Math.min(100, Math.max(0, value));
}

export const MAX_PROFILE_IMAGE_BYTES = 5 * 1024 * 1024;

export function validateProfileImage(file) {
  if (!file) return { valid: true, error: "" };
  if (!file.type?.startsWith("image/")) {
    return { valid: false, error: "Please select an image file." };
  }
  if (file.size > MAX_PROFILE_IMAGE_BYTES) {
    return { valid: false, error: "Profile image must be smaller than 5 MB." };
  }
  return { valid: true, error: "" };
}

export function calculateDraggedImagePosition({
  origin,
  start,
  current,
  size
}) {
  return {
    x: clampImagePosition(origin.x - ((current.x - start.x) / size.width) * 100),
    y: clampImagePosition(origin.y - ((current.y - start.y) / size.height) * 100)
  };
}

export function isSubmitDisabled(isFormValid, isLoading) {
  return !isFormValid || isLoading;
}

export function readImagePreview(file, FileReaderClass) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("No image selected"));
      return;
    }

    const Reader = FileReaderClass || FileReader;
    const reader = new Reader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Unable to read image"));
    reader.readAsDataURL(file);
  });
}

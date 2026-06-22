function isValidPhone(phone) {
  return typeof phone === 'string' && /^\d{10}$/.test(phone);
}

function isValidPassword(password) {
  return typeof password === 'string' &&
         password.length >= 8 &&
         /[a-zA-Z]/.test(password) &&
         /\d/.test(password);
}

module.exports = {
  isValidPhone,
  isValidPassword
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;
const VALID_ROLES = ["USER", "ADMIN", "STORE_OWNER"];

const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;

exports.normalizeString = (value) => (typeof value === "string" ? value.trim() : "");

exports.validateEmail = (email) => isNonEmptyString(email) && EMAIL_REGEX.test(email.trim());

exports.validateName = (name) => isNonEmptyString(name) && name.trim().length >= 20 && name.trim().length <= 60;

exports.validateAddress = (address) => !address || (typeof address === "string" && address.trim().length <= 400);

exports.validatePassword = (password) => isNonEmptyString(password) && PASSWORD_REGEX.test(password);

exports.validateRole = (role) => VALID_ROLES.includes(role);
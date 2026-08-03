/**
 * validation.js
 * -----------------------------------------------------------------------
 * Custom regex-based validation for the boat registration form.
 * No external validation library is used per project requirements.
 * -----------------------------------------------------------------------
 */

export const PATTERNS = {
  boatName: /^[A-Za-z0-9 ]{3,50}$/,
  ownerName: /^[A-Za-z ]+$/,
  registrationNumber: /^[A-Z0-9-]{5,20}$/,
  policyNumber: /^[A-Z0-9]{6,20}$/,
};

export const ACCEPTED_FILE_TYPES = ['application/pdf', 'image/png', 'image/jpeg'];
export const ACCEPTED_FILE_EXTENSIONS = ['.pdf', '.png', '.jpg', '.jpeg'];
export const REJECTED_FILE_EXTENSIONS = ['.zip', '.rar', '.exe'];
export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

/**
 * Validates Step 1 - Boat Information
 * @param {Object} data
 * @returns {Object} field-keyed error messages (empty object = valid)
 */
export function validateBoatInfo(data) {
  const errors = {};

  if (!data.boatName?.trim()) {
    errors.boatName = 'Boat name is required.';
  } else if (!PATTERNS.boatName.test(data.boatName.trim())) {
    errors.boatName = 'Boat name must be 3-50 characters, letters, numbers and spaces only.';
  }

  if (!data.ownerName?.trim()) {
    errors.ownerName = 'Owner name is required.';
  } else if (!PATTERNS.ownerName.test(data.ownerName.trim())) {
    errors.ownerName = 'Owner name must contain letters and spaces only.';
  }

  if (!data.registrationNumber?.trim()) {
    errors.registrationNumber = 'Registration number is required.';
  } else if (!PATTERNS.registrationNumber.test(data.registrationNumber.trim())) {
    errors.registrationNumber =
      'Registration number must be 5-20 characters: uppercase letters, numbers, and hyphens only.';
  }

  // Boat type is optional, no pattern enforced beyond presence not being required.

  return errors;
}

/**
 * Validates Step 2 - Registration Details
 * All fields optional per spec, but if dates are provided, expiry must be after registration.
 * Boat length / weight, if provided, must be positive numbers.
 * @param {Object} data
 * @returns {Object}
 */
export function validateRegistrationDetails(data) {
  const errors = {};

  if (data.registrationDate && data.expiryDate) {
    const regDate = new Date(data.registrationDate);
    const expDate = new Date(data.expiryDate);
    if (expDate <= regDate) {
      errors.expiryDate = 'Expiry date must be after the registration date.';
    }
  }

  if (data.boatLength && (isNaN(data.boatLength) || Number(data.boatLength) <= 0)) {
    errors.boatLength = 'Boat length must be a positive number.';
  }

  if (data.boatWeight && (isNaN(data.boatWeight) || Number(data.boatWeight) <= 0)) {
    errors.boatWeight = 'Boat weight must be a positive number.';
  }

  return errors;
}

/**
 * Validates Step 3 - Insurance
 * @param {Object} data
 * @param {File|null} file
 * @returns {Object}
 */
export function validateInsurance(data, file) {
  const errors = {};

  if (!data.insuranceProvider?.trim()) {
    errors.insuranceProvider = 'Insurance provider is required.';
  }

  if (!data.policyNumber?.trim()) {
    errors.policyNumber = 'Policy number is required.';
  } else if (!PATTERNS.policyNumber.test(data.policyNumber.trim())) {
    errors.policyNumber = 'Policy number must be 6-20 uppercase letters/numbers.';
  }

  if (!file) {
    errors.document = 'Please upload the insurance document.';
  }

  return errors;
}

/**
 * Validates a File object for type and size restrictions.
 * @param {File} file
 * @returns {string|null} error message or null if valid
 */
export function validateFile(file) {
  if (!file) return 'No file selected.';

  const lowerName = file.name.toLowerCase();
  const hasRejectedExtension = REJECTED_FILE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));

  if (hasRejectedExtension) {
    return 'Unsupported file type. ZIP, RAR, and EXE files are not accepted.';
  }

  const hasAcceptedExtension = ACCEPTED_FILE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasAcceptedMime = ACCEPTED_FILE_TYPES.includes(file.type);

  if (!hasAcceptedExtension || (file.type && !hasAcceptedMime)) {
    return 'Unsupported file type. Only PDF, PNG, JPG, and JPEG files are accepted.';
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'File is too large. Maximum allowed size is 5MB.';
  }

  return null;
}

/** Returns true if an errors object has no keys */
export function isValid(errors) {
  return Object.keys(errors).length === 0;
}

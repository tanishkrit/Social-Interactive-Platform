/**
 * Validates Date of Birth and enforces strict 18+ policy on DT.
 */

export interface AgeValidationResult {
  valid: boolean;
  age: number;
  message: string;
}

export function calculateAge(dobString: string): number {
  if (!dobString) return 0;
  const birthDate = new Date(dobString);
  if (isNaN(birthDate.getTime())) return 0;

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

export function validateAge18Plus(dobString: string): AgeValidationResult {
  if (!dobString || !/^\d{4}-\d{2}-\d{2}$/.test(dobString)) {
    return {
      valid: false,
      age: 0,
      message: 'Please enter a valid date of birth (YYYY-MM-DD)',
    };
  }

  const birthDate = new Date(dobString);
  if (isNaN(birthDate.getTime())) {
    return {
      valid: false,
      age: 0,
      message: 'Invalid date format',
    };
  }

  const age = calculateAge(dobString);

  if (age < 18) {
    return {
      valid: false,
      age,
      message: 'DT is strictly an 18+ social activity platform. You must be at least 18 years old to join.',
    };
  }

  if (age > 110) {
    return {
      valid: false,
      age,
      message: 'Please enter a realistic date of birth.',
    };
  }

  return {
    valid: true,
    age,
    message: `Verified age: ${age} years old`,
  };
}

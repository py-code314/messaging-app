export function validateLastNameInput(
  lastName,
  setValidFormData,
  setErrorMsgs
) {
  const trimmedName = lastName.trim()

  /* ---------------------------
  - Accept multiple words
  - Accept english alphabets along with accented ones
  - Minimum two letters
  - Can contain dots, commas, apostrophes and hyphens
  - Comma must be followed by a space (Eg: Smith, John)
  - Dot is allowed only at the end (Eg: Jr.)
  - No consecutive special characters
  - Start of the string must be a letter
  - No max limit
  ------------------------------ */
  const nameRegex =
    /^(?=(?:.*[A-Za-z\xC0-\uFFFF]){2})[a-zA-Z\xC0-\uFFFF]+(?:(?: |'|-|, )[a-zA-Z\xC0-\uFFFF]+)*[.]{0,1}$/

  if (!trimmedName) {
    setValidFormData((prevValid) => ({ ...prevValid, lastName: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      lastName: 'Please enter your last name',
    }))
  } else if (!nameRegex.test(trimmedName)) {
    setValidFormData((prevValid) => ({ ...prevValid, lastName: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      lastName: 'Invalid last name',
    }))
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, lastName: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      lastName: '',
    }))
  }
}

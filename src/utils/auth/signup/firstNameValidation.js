export function validateFirstNameInput(
  firstName,
  setValidFormData,
  setErrorMsgs
) {
  const trimmedName = firstName.trim()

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
    setValidFormData((prevValid) => ({ ...prevValid, firstName: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      firstName: 'Please enter your first name',
    }))
  } else if (!nameRegex.test(trimmedName)) {
    setValidFormData((prevValid) => ({ ...prevValid, firstName: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      firstName: 'Invalid first name',
    }))
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, firstName: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      firstName: '',
    }))
  }
}

function isStrongPassword(password) {
  return new Promise((resolve, reject) => {

    // 1) length check
    if (password.length < 8) {
      reject("Password must be at least 8 characters long");
      return;
    }

    let hasUppercase = false;
    let hasLowercase = false;
    let hasNumber = false;
    let hasSpecialChar = false;

    // 2–5) character checks
    for (let i = 0; i < password.length; i++) {
      const char = password[i];

      if (char >= 'A' && char <= 'Z') {
        hasUppercase = true;
      } else if (char >= 'a' && char <= 'z') {
        hasLowercase = true;
      } else if (char >= '0' && char <= '9') {
        hasNumber = true;
      } else {
        hasSpecialChar = true;
      }
    }

    // final decision
    if (hasUppercase && hasLowercase && hasNumber && hasSpecialChar) {
      resolve(true);
    } else {
      reject("Password does not meet all conditions");
    }
  });
}
isStrongPassword("Abc@1234")
  .then(result => console.log(result))   // true
  .catch(error => console.log(error));
isStrongPassword("abc123")
  .then(result => console.log(result))
  .catch(error => console.log(error));

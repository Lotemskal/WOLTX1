# Registration, Login, and Logout

This page documents the Exercise 5 mobile authentication flow, including registration validation, profile-image selection, login feedback, successful authentication, and logout.

Only safe demo information is used in the screenshots.

## Registration Screen

### Steps

1. Start the backend services.
2. Start the React Native application.
3. Open the registration screen from the login page.
4. Verify that the registration form displays all required fields.

### Expected Result

The registration screen loads successfully and allows the user to enter the required account information.

## Required-Field Validation

### Steps

1. Open the registration screen.
2. Leave one or more required fields empty.
3. Press the registration button.

### Expected Result

The account is not created. Clear validation messages are displayed for the missing or invalid fields.

### Evidence

![Registration validation](images/register-validation.png)

## Password Validation

### Steps

1. Enter a password that does not satisfy the application's requirements.
2. Complete the remaining required fields.
3. Press the registration button.

### Expected Result

The account is not created, and the application displays a password-validation message.

## Password Confirmation

### Steps

1. Enter a valid password.
2. Enter a different value in the password-confirmation field.
3. Press the registration button.

### Expected Result

The application rejects the registration and informs the user that the passwords do not match.

## Profile-Image Selection

### Steps

1. Press the profile-image selection control.
2. Select an image using the supported camera or photo-library option.
3. Return to the registration screen.

### Expected Result

The selected profile image is previewed before registration.

### Evidence

![Registration image preview](images/register-image-preview.png)

## Successful Registration

### Steps

1. Complete every required field using safe demo information.
2. Enter a valid password and matching password confirmation.
3. Select a profile image if required.
4. Press the registration button.

### Expected Result

The account is created successfully, and the application displays the appropriate confirmation or navigation result.

### Evidence

![Successful registration](images/successful-registration.png)

## Invalid Login

### Steps

1. Open the login screen.
2. Enter an invalid demo username or password.
3. Press the login button.

### Expected Result

The user remains on the login screen and receives a clear invalid-credentials message.

### Evidence

![Invalid login](images/invalid-login.png)

## Successful Login

### Steps

1. Enter valid safe demo credentials.
2. Press the login button.

### Expected Result

The user is authenticated and taken to the application's main authenticated screen.

### Evidence

![Successful login](images/successful-login.png)

## Logout

### Steps

1. Log in using a safe demo account.
2. Open the profile or account screen.
3. Press the logout button.

### Expected Result

The authenticated session is cleared, and the application returns to the login screen.

### Evidence

![Login screen after logout](images/logout-login-screen.png)

## Authentication Verification Checklist

- [x] Registration screen opens.
- [x] Required fields are validated.
- [x] Invalid passwords are rejected.
- [x] Password mismatch is rejected.
- [x] Profile-image selection and preview work.
- [x] Valid registration succeeds.
- [x] Invalid login displays an error.
- [x] Valid login succeeds.
- [x] Logout clears the session and returns to login.

## Additional Regression Evidence

The complete Sprint 5 regression evidence, including authentication and application-flow screenshots, is available in:

[View the complete Sprint 5 regression evidence](../docs/evidence/sprint-5-regression-evidence.pdf)

## Final Regression Report

The final automated and manual regression results are documented in:

[View the WOLT-775 final regression report](../docs/reports/WOLT-775-final-regression-report.md)
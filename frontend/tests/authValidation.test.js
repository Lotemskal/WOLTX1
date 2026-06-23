import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateDraggedImagePosition,
  clampImagePosition,
  createRegistrationValidators,
  doPasswordsMatch,
  isLoginFormValid,
  isPasswordValid,
  isSubmitDisabled,
  readImagePreview,
  validateProfileImage
} from "../src/utils/authValidation.js";

// Checks that an empty registration form is rejected by every required validator.
test("VAL-01 empty registration fields are invalid", () => {
  const validators = createRegistrationValidators("");
  assert.equal(Object.hasOwn(validators, "image"), false);
  for (const validate of Object.values(validators)) {
    assert.equal(validate(""), false);
  }
});

// Checks that a profile image is optional and does not block registration.
test("VAL-11 registration does not require a profile image", () => {
  const validators = createRegistrationValidators("Strong123");
  assert.equal(Object.hasOwn(validators, "image"), false);
});

// Checks that short passwords or passwords without letters and numbers are rejected.
test("VAL-02 weak passwords are rejected", () => {
  assert.equal(isPasswordValid("1234567"), false);
  assert.equal(isPasswordValid("abcdefgh"), false);
  assert.equal(isPasswordValid("12345678"), false);
  assert.equal(isPasswordValid("Strong123"), true);
});

// Checks that registration is blocked when the two passwords are different.
test("VAL-03 password mismatch is rejected", () => {
  assert.equal(doPasswordsMatch("Strong123", "Different123"), false);
  assert.equal(doPasswordsMatch("Strong123", "Strong123"), true);
});

// Checks that the selected image is converted into preview data.
test("VAL-10 selected image creates a preview", async () => {
  class FakeFileReader {
    readAsDataURL(file) {
      this.result = `data:${file.type};base64,preview`;
      this.onloadend();
    }
  }

  const preview = await readImagePreview(
    { type: "image/png" },
    FakeFileReader
  );

  assert.equal(preview, "data:image/png;base64,preview");
});

// Checks that preview creation fails clearly when no file was selected.
test("VAL-10 missing image file does not create a preview", async () => {
  await assert.rejects(readImagePreview(null), /No image selected/);
});

// Checks that a browser file-reading error is returned to the registration UI.
test("VAL-10 image reading failure is reported", async () => {
  class FailingFileReader {
    readAsDataURL() {
      this.onerror();
    }
  }

  await assert.rejects(
    readImagePreview({ type: "image/png" }, FailingFileReader),
    /Unable to read image/
  );
});

// Checks that dragging the image cannot move its saved position outside the circle.
test("VAL-12 image position stays inside the allowed range", () => {
  assert.equal(clampImagePosition(-20), 0);
  assert.equal(clampImagePosition(40), 40);
  assert.equal(clampImagePosition(140), 100);
});

// Checks that dragging changes the saved image position in the expected direction.
test("VAL-13 dragging updates the profile image position", () => {
  const position = calculateDraggedImagePosition({
    origin: { x: 50, y: 50 },
    start: { x: 10, y: 10 },
    current: { x: 30, y: 0 },
    size: { width: 100, height: 100 }
  });

  assert.deepEqual(position, { x: 30, y: 60 });
});

// Checks that non-image files and oversized images are rejected.
test("VAL-14 invalid profile image files are rejected", () => {
  assert.equal(
    validateProfileImage({ type: "text/plain", size: 100 }).valid,
    false
  );
  assert.equal(
    validateProfileImage({ type: "image/png", size: 6 * 1024 * 1024 }).valid,
    false
  );
  assert.equal(
    validateProfileImage({ type: "image/png", size: 1024 }).valid,
    true
  );
});

// Checks that an active request disables submit and prevents a second submission.
test("AUTH-11 submit stays disabled while a request is loading", () => {
  assert.equal(isSubmitDisabled(true, true), true);
  assert.equal(isSubmitDisabled(true, false), false);
  assert.equal(isSubmitDisabled(false, false), true);
});

// Checks that login cannot be submitted when username or password is empty.
test("VAL-06 empty login fields are rejected", () => {
  assert.equal(isLoginFormValid("", ""), false);
  assert.equal(isLoginFormValid("lotem", ""), false);
  assert.equal(isLoginFormValid("", "Strong123"), false);
  assert.equal(isLoginFormValid("lotem", "Strong123"), true);
});

/* This file defines the user object. 
The password is stored only because login needs to compare it later, 
but it must not be returned in API responses. */

class User {
  constructor(id, username, password, fullName, phone, address, image, imagePosition) {
    this.id = id;
    this.username = username;
    this.password = password;
    this.fullName = fullName;
    this.phone = phone;
    this.address = address;
    this.image = image || '';
    this.imagePosition = imagePosition || { x: 50, y: 50 };
    this.createdAt = new Date().toISOString();
  }
}

module.exports = User;

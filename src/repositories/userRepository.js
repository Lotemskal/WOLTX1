/*The repository talks directly to memory storage. 
The controller should not access the users array directly.*/

const memoryStore = require('../data/memoryStore');

function createUser(user) {
  memoryStore.users.push(user);
  return user;
}

function findUserById(id) {
  return memoryStore.users.find(user => user.id === id);
}

function findUserByUsername(username) {
  return memoryStore.users.find(user => user.username === username);
}

module.exports = {
  createUser,
  findUserById,
  findUserByUsername
};
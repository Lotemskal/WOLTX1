/* This is where users are saved. 
The assignment says the server should save data in memory, 
meaning the data disappears when the server restarts. 
In-memory data store for users */

const memoryStore = {
  users: []
};

module.exports = memoryStore;
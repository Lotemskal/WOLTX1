/* This is where users and restaurants are saved.
The assignment says the server should save data in memory,
meaning the data disappears when the server restarts.
In-memory data store */
const memoryStore = {
    users: [],
    restaurants: [],
    products: [],
    orders: []
};

module.exports = memoryStore;
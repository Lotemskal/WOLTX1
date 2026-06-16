const net = require('net');

const HOST = '127.0.0.1';
const PORT = 5555;

const recordProductView = (userId, productId) => {
    return new Promise((resolve, reject) => {
        const client = new net.Socket();

        client.connect(PORT, HOST, () => {
            client.write(`PATCH ${userId} ${productId}\n`);
        });

        client.on('data', (data) => {
            resolve(data.toString());
            client.destroy();
        });

        client.on('error', (error) => {
            reject(error);
        });
    });
};

module.exports = {
    recordProductView
};
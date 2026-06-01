function generateEmail() {

    const random = Math.floor(Math.random() * 10000);

    return `user${random}@gmail.com`;
}

module.exports = {
    generateEmail
};
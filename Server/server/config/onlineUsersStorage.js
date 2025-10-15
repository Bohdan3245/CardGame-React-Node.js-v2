//Map() де ключ це ім'я, а socketID значення
let onlineUserByName = new Map();
//Map() де ключ це socketID, а ім'я значення
let onlineUserBySocketID = new Map();

module.exports = { onlineUserByName, onlineUserBySocketID };

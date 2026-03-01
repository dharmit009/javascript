function createMessage(phoneNumber, message) {
	const returner = { phoneNumber: phoneNumber, message: message, messageLength: message.length }
	return returner;
}

console.log(createMessage(148255510981, "Thanks for signing up"));
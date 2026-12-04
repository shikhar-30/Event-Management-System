// Event Registration Feature

function registerForEvent(eventName, userName) {

    if (!eventName || !userName) {
        return "Please provide event and user details.";
    }

    return `${userName} successfully registered for ${eventName}!`;
}

// Example
console.log(
    registerForEvent("Tech Fest 2026", "Student")
);

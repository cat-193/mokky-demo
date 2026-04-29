export function showMessage(text, type = 'success') {
	const messagesDiv = document.getElementById('messages');
	const messageEl = document.createElement('div');
	messageEl.className = type;
	messageEl.textContent = text;

	messagesDiv.appendChild(messageEl);

	setTimeout(() => messageEl.remove(), 3000);
}

import { checkAuth } from "../js-common/checkAuth.js";
import { clearToken, getToken } from "../js-common/storage.js";
import { showMessage } from "../js-common/ui.js";

let state = {
	token: getToken(),
	user: null
}

document.addEventListener('DOMContentLoaded', async () => {
	if (!state.token) {
		window.location.href = 'index.html';
		return;
	}

	state.user = await checkAuth(state.token);

	if (!state.user) {
		redirectToAuthPage();
		return;
	}

	showUserInfo();

	const logoutButton = document.getElementById('logoutBtn');
	logoutButton.addEventListener('click', handleLogout)
})



function redirectToAuthPage() {
	clearToken();
	showMessage('Сессия истекла. Пожалуйста, войдите снова.', 'error');
	setTimeout(() => window.location.href = 'index.html', 2000);
}

function showUserInfo() {
	const userNameEl = document.getElementById('userName');
	userNameEl.textContent = state.user.name || state.user.email;
}

function handleLogout() {
	clearToken()
	showMessage('Вы вышли из системы', 'error');
	setTimeout(() => window.location.href = 'index.html', 2000);
}
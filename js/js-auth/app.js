import { getToken, saveToken } from "../js-common/storage.js";
import { showMessage } from "../js-common/ui.js";
import { login, register } from "./auth.js";

document.addEventListener('DOMContentLoaded', () => {

	const checkToken = getToken();
	if (checkToken) {
		window.location.href = 'products.html';
		return;
	}

	const registerForm = document.getElementById('registerForm');
	registerForm.addEventListener('submit', handleRegister);

	const loginForm = document.getElementById('loginForm');
	loginForm.addEventListener('submit', handleLogin);
})

export async function handleRegister(event) {
	event.preventDefault();

	const email = document.getElementById('regEmail').value;
	const password = document.getElementById('regPassword').value;
	const name = document.getElementById('regName').value;

	try {
		const data = await register(email, password, name);

		saveToken(data.token);

		showMessage('Регистрация успешна!', 'success');
		setTimeout(() => window.location.href = 'products.html', 1000);
	} catch (error) {
		showMessage('Ошибка регистрации: ' + error.message, 'error');
	}
}

export async function handleLogin(event) {
	event.preventDefault();

	const email = document.getElementById('loginEmail').value;
	const password = document.getElementById('loginPassword').value;

	try {
		const data = await login(email, password);

		saveToken(data.token);

		showMessage('Вход успешен!', 'success');
		setTimeout(() => window.location.href = 'products.html', 1000);
	} catch (error) {
		showMessage('Ошибка входа: ' + error.message, 'error');
	}
}
import { API_URL } from "../js-common/config.js";

export async function register(email, password, name) {
	const response = await fetch(`${API_URL}/register`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ email, password, name })
	})

	if (!response.ok) {
		const errorData = await response.json();
		throw new Error(errorData.message || 'Ошибка регистрации');
	}

	return await response.json();
}

export async function login(email, password) {
	const response = await fetch(`${API_URL}/auth`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ email, password })
	})

	if (!response.ok) {
		const errorData = await response.json();
		throw new Error(errorData.message || 'Ошибка входа');
	}

	return await response.json();
}
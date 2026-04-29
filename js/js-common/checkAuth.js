import { API_URL } from "./config.js";

export async function checkAuth(token) {
	try {
		const response = await fetch(`${API_URL}/auth_me`, {
			headers: {
				'Authorization': `Bearer ${token}`
			}
		})

		if (!response.ok) {
			return null;
		}
		return await response.json();
	} catch (error) {
		console.error('Ошибка проверки авторизации:', error);
		return null;
	}
}
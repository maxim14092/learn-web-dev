async function requestJson(url) {
  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error('Не удалось связаться с сервером. Проверьте подключение.');
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Сервер вернул некорректный ответ.');
  }

  if (!response.ok) {
    throw new Error(data.message || `Ошибка сервера: ${response.status}`);
  }
  return data;
}

export function fetchToday() {
  return requestJson('/api/booking/today');
}

export function fetchSlots(date) {
  const params = new URLSearchParams({
    day: String(date.day),
    month: String(date.month),
    year: String(date.year)
  });

  if (import.meta.env.VITE_API_FORCE_ERROR === 'true') {
    params.set('error', '1');
  }
  return requestJson(`/api/slots?${params.toString()}`);
}

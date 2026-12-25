
const BASE_URL = 'http://localhost:3001'

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(data?.message || 'Ошибка при обращении к серверу')
  }

  return data
}

// Получить все учебные работы
export const getWorks = () => {
  return request('/api/works')
}

// Добавить учебную работу
export const createWork = (work) => {
  return request('/api/works', {
    method: 'POST',
    body: JSON.stringify(work),
  })
}

// Полностью изменить учебную работу
export const updateWork = (id, updatedData) => {
  return request(`/api/works/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updatedData),
  })
}

// Изменить только статус работы
export const updateWorkStatus = (id, status) => {
  return request(`/api/works/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

// Удалить учебную работу
export const deleteWork = (id) => {
  return request(`/api/works/${id}`, {
    method: 'DELETE',
  })
}

// Авторизация
export const loginRequest = (login, password) => {
  return request('/api/login', {
    method: 'POST',
    body: JSON.stringify({ login, password }),
  })
}

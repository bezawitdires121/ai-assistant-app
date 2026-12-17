const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const getVisitorId = () => {
  let visitorId = localStorage.getItem('nova_visitor_id');

  if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem('nova_visitor_id', visitorId);
  }

  return visitorId;
};

const visitorHeaders = () => ({
  'Content-Type': 'application/json',
  'X-Visitor-Id': getVisitorId(),
});

const getErrorMessage = async (response, fallback) => {
  try {
    const data = await response.json();
    return data.error?.message || fallback;
  } catch {
    return fallback;
  }
};

export const sendMessage = async (message, chatId) => {
  const response = await fetch(`${BASE_URL}/api/chat`, {
    method: 'POST',
    headers: visitorHeaders(),
    body: JSON.stringify({ message, chatId }),
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response, 'Server error'));
  }

  return response.json();
};

export const fetchChats = async () => {
  const response = await fetch(`${BASE_URL}/api/chat`, {
    headers: visitorHeaders(),
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response, 'Failed to fetch chats'));
  }

  return response.json();
};

export const fetchChatById = async (id) => {
  const response = await fetch(`${BASE_URL}/api/chat/${id}`, {
    headers: visitorHeaders(),
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response, 'Failed to fetch chat'));
  }

  return response.json();
};

export const deleteChatApi = async (id) => {
  const response = await fetch(`${BASE_URL}/api/chat/${id}`, {
    method: 'DELETE',
    headers: visitorHeaders(),
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response, 'Failed to delete chat'));
  }

  return response.json();
};

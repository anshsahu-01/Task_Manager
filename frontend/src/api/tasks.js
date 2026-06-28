import { http } from './http';

export const fetchTasks = async () => {
  const response = await http.get('/tasks');

  return {
    count: response.data.count ?? 0,
    data: response.data.data ?? [],
  };
};

export const createTask = async (payload) => {
  const response = await http.post('/tasks', payload);

  return {
    message: response.data.message,
    data: response.data.data,
  };
};

export const updateTask = async (taskId, payload) => {
  const response = await http.put(`/tasks/${taskId}`, payload);

  return {
    message: response.data.message,
    data: response.data.data,
  };
};

export const deleteTask = async (taskId) => {
  const response = await http.delete(`/tasks/${taskId}`);

  return response.data;
};

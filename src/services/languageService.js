import { API } from "../api";

export const getLanguages = async () => {
  const response = await API.get("/languages");
  return response.data;
};

export const getLessonsByLanguage = async (languageId) => {
  const response = await API.get(`/languages/${languageId}/lessons`);
  return response.data;
};

export const getLessonDetails = async (lessonId) => {
  const response = await API.get(`/lessons/${lessonId}`);
  return response.data;
};

export const saveLessonProgress = async (lessonId, userId, progressData) => {
  const response = await API.post(`/lessons/${lessonId}/progress`, {
    userId,
    ...progressData,
  });
  return response.data;
};

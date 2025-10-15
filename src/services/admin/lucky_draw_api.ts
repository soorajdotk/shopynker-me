import apiClient from "@/lib/apiClient";

// ✅ Get all Lucky Draws
const getLuckyDraw = async () => {
  const response = await apiClient.get("/lucky-draw");
  return response.data.data;
};

// ✅ Create a new Lucky Draw
const createLuckyDraw = async (data: FormData) => {
  const response = await apiClient.post("/lucky-draw", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

// ✅ Update Lucky Draw
const editLuckyDraw = async (id: number, data: FormData) => {
  const response = await apiClient.put(`/lucky-draw/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

// ✅ Delete Lucky Draw
const deleteLuckyDraw = async (id: number) => {
  const response = await apiClient.delete(`/lucky-draw/${id}`);
  return response.data;
};

const drawWinnder = async (id: number) => {
  const response = await apiClient.patch(`/lucky-draw/${id}/draw`);
  return response.data;
};

export {
  getLuckyDraw,
  createLuckyDraw,
  editLuckyDraw,
  deleteLuckyDraw,
  drawWinnder,
};

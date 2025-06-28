declare global {
  interface Window {
    __SHOPYNKER_API_BASE_URL__: string;
  }
}

const BASE_URL = window.__SHOPYNKER_API_BASE_URL__;
const API_URL = `${BASE_URL}/api/`;
const BASE_FILE_URL = `${BASE_URL}/uploads/`;

export { API_URL, BASE_FILE_URL };

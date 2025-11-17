
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/services'; // Assuming the backend is running on port 5000

const getAllServices = () => {
  return axios.get(API_URL);
};

export default {
  getAllServices,
};

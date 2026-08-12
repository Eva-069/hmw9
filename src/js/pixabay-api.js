import axios from "axios";

axios.defaults.baseURL = "https://pixabay.com/api/";
const API_KEY = '49128328-40b7663ea8133e074da395987';

 export async function getImagesByQuery(query, page = 1) {
   const params = {
     key: API_KEY,
     q: query,
     image_type: "photo",
     orientation: "horizontal",
     safesearch: true,
     per_page: 15,
     page,
   };
   const responce = await axios.get("", { params });
   return responce.data
 }
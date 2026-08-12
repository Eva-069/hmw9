import { getImagesByQuery } from "./js/pixabay-api";
import { createGallery, clearGallery, showLoader, hideLoader, smoothScroll } from "./js/render-functions";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const form = document.querySelector('.form');
const btnload = document.querySelector('.load-more');
const input = form.querySelector("input");

let currPage = 1;
let totalPage = 1;
let currentQuery = "";


form.addEventListener('submit', async (e) => {
  e.preventDefault();
 currentQuery = input.value.trim();
    currPage = 1;

    if (currentQuery === "") {
        iziToast.error({ message: "Please enter a search term!" });
        return;
    }
  clearGallery();
  btnload.style.display = 'none';
  showLoader();

  try {
    const data = await getImagesByQuery(currentQuery, currPage);
    if (data.hits.length === 0) {
      iziToast.warning(({ message: "Sorry, no images found. Try another query!" }))
    } else {
      createGallery(data.hits);
      totalPage = Math.ceil(data.totalHits / 15);
      if (currPage < totalPage) {
        btnload.style.display = 'block';
      }
    }
  } catch (error) {
    iziToast.error({ message: "Something went wrong. Please try again." })
  } finally {
    hideLoader();
  }
});

btnload.addEventListener('click', async () => {
  currPage += 1;
  showLoader();

  try {
    const data = await getImagesByQuery(currentQuery, currPage);
    createGallery(data.hits);
    if (currPage >= totalPage) {
      btnload.style.display = 'none';
      iziToast.info({ message: "We're sorry, but you've reached the end of search results." })
    }
    smoothScroll();
  } catch(error) {
      iziToast.error({ message: "Something went wrong. Please try again." })
  } finally { hideLoader()}
})
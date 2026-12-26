import { getImagesByQuery } from './js/pixabay-api';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions';

import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.form');
const searchInput = document.querySelector('.search-input');

form.addEventListener('submit', event => {
  event.preventDefault();

  const query = searchInput.value.trim();
  if (!query) {
    iziToast.error({
      title: 'Error',
      message: 'Input can not be empty',
    });
    return;
  }
  clearGallery();
  showLoader();

  getImagesByQuery(query)
    .then(res => {
      if (res.data.hits.length === 0) {
        iziToast.error({
          title: 'Error',
          message:
            'Sorry, there are no images matching your search query. Please try again!',
        });
        return;
      }
      createGallery(res.data.hits);
    })
    .catch(error => {
      iziToast.error({
        title: error,
        message: 'Server response error',
      });
    })
    .finally(() => {
      hideLoader();
    });
});

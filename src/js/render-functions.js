import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader-wrap');

export const createGallery = images => {
  const galleryMarkup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => {
        return `<li class="gallery-item">
  <a class="gallery-link" href="${largeImageURL}" data-description="${tags}">
    <img
      class="gallery-image"
      src="${webformatURL}"
      alt="${tags}"
      
    />
  </a>
  <ul class = "img-description"> 
  <li class ="description">
    <span class="description-title">Likes</span>
    <span class="description-value">${likes}</span>
    </li> 
  <li class ="description">
    <span class="description-title">Views</span>
    <span class="description-value">${views}</span>
  </li>
  <li class ="description">
    <span class="description-title">Comments</span>
    <span class="description-value">${comments}</span>
  </li>
  <li class ="description">
    <span class="description-title">Downloads</span>
    <span class="description-value">${downloads}</span>
  </li>
  </ul>
</li>
`;
      }
    )
    .join('');
  gallery.innerHTML = galleryMarkup;
  const modal = GLightbox({
    selector: '.gallery-link',
    loop: true,
    closeOnOutsideClick: true,
    keyboardNavigation: true,
  });
  modal.reload();
};
export const clearGallery = () => {
  gallery.innerHTML = '';
};
export const showLoader = () => {
  loader.classList.remove('is-hidden');
};
export const hideLoader = () => {
  loader.classList.add('is-hidden');
};

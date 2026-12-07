import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

const ROLES = ['image', 'eyebrow', 'title', 'description', 'link'];

/**
 * Decorates cards. Cell order per card: image, eyebrow, title, description, link.
 * @param {Element} block The cards block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    [...row.children].forEach((cell, i) => {
      const role = ROLES[i];
      if (!cell.textContent.trim() && !cell.querySelector('picture, a')) return;
      if (role === 'image') {
        cell.className = 'cards-card-image';
        li.append(cell);
        return;
      }
      const body = li.querySelector('.cards-card-body') || document.createElement('div');
      body.className = 'cards-card-body';
      if (role === 'eyebrow') {
        const p = document.createElement('p');
        p.className = 'cards-card-eyebrow';
        p.textContent = cell.textContent.trim();
        moveInstrumentation(cell, p);
        body.append(p);
      } else if (role === 'title') {
        const h3 = document.createElement('h3');
        h3.textContent = cell.textContent.trim();
        moveInstrumentation(cell, h3);
        body.append(h3);
      } else if (role === 'description') {
        cell.className = 'cards-card-description';
        body.append(cell);
      } else {
        const a = cell.querySelector('a');
        if (a) {
          a.className = 'cards-card-link';
          body.append(a);
        }
      }
      if (!body.parentElement) li.append(body);
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
  block.replaceChildren(ul);
}

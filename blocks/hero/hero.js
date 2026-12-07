import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

const ROLES = ['image', 'eyebrow', 'description', 'title', 'primary', 'secondary'];

/**
 * Decorates the hero. Cell order follows the model: image, eyebrow, description, title,
 * primary CTA, secondary CTA.
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const content = document.createElement('div');
  content.className = 'hero-content';
  const actions = document.createElement('div');
  actions.className = 'hero-actions';
  let image;
  let description;

  cells.forEach((cell, i) => {
    const role = ROLES[i];
    if (role === 'image') {
      const img = cell.querySelector('img');
      if (img) {
        const pic = createOptimizedPicture(img.src, img.alt, true, [{ width: '1600' }]);
        moveInstrumentation(img, pic.querySelector('img'));
        img.closest('picture').replaceWith(pic);
        cell.className = 'hero-image';
        image = cell;
      }
      return;
    }
    if (!cell.textContent.trim() && !cell.querySelector('a')) return;
    if (role === 'eyebrow') {
      const p = document.createElement('p');
      p.className = 'hero-eyebrow';
      p.textContent = cell.textContent.trim();
      moveInstrumentation(cell, p);
      content.append(p);
    } else if (role === 'title') {
      const h1 = document.createElement('h1');
      h1.textContent = cell.textContent.trim();
      moveInstrumentation(cell, h1);
      content.append(h1);
    } else if (role === 'description') {
      cell.className = 'hero-description';
      description = cell;
    } else {
      const a = cell.querySelector('a');
      if (a) {
        a.className = `button ${role === 'primary' ? 'primary' : 'secondary'}`;
        // the CTA text field is authored as a paragraph next to the link
        const label = [...cell.querySelectorAll('p')]
          .find((p) => !p.querySelector('a') && p.textContent.trim());
        if (label) a.textContent = label.textContent.trim();
        actions.append(a);
      }
    }
  });

  if (description) content.append(description);
  if (actions.children.length) content.append(actions);
  block.replaceChildren(...(image ? [image] : []), content);
}

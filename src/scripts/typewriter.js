import skills from '../data/skills.json';

const word = document.querySelector('[data-skill]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let index = 0;
let length = 0;
let erasing = false;

function tick() {
  const skill = skills[index];
  length += erasing ? -1 : 1;
  word.textContent = skill.slice(0, length);

  let delay = erasing ? 45 : 90;

  if (length === skill.length) {
    erasing = true;
    delay = 1800;
  } else if (length === 0) {
    index = (index + 1) % skills.length;
    erasing = false;
    delay = 250;
  }

  setTimeout(tick, delay);
}

if (word && skills.length > 1 && !reducedMotion) {
  word.setAttribute('data-running', '');
  tick();
}

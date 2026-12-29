import skillList from '../data/skills.json';

function shuffle(items) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

const skills = shuffle(skillList);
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

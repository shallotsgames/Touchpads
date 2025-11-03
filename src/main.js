import * as THREE from 'three';

const displayA = document.createElement("div");
document.body.appendChild(displayA)

const displayB = document.createElement("div");
document.body.appendChild(displayB)

const padA = document.createElement("div");
padA.classList.add("padA")
document.body.appendChild(padA)

const padB = document.createElement("div");
padB.classList.add("padB")
document.body.appendChild(padB)

function findElementCenter(element) {
  const rect = element.getBoundingClientRect()
  const width = rect.width
  const height = rect.height
  const x = rect.left + Math.round(width/2)
  const y = rect.top + Math.round(height/2)
  const center = new THREE.Vector2(x, y)
  return center
}

const centerA = findElementCenter(padA)
const centerB = findElementCenter(padB)

console.log(`${centerA.x}, ${centerA.y}; ${centerB.x}, ${centerB.y};`)

/* const windowWidth = window.innerWidth;
const windowHeight = window.innerHeight;

// console.log(`Height: ${windowHeight}, Width: ${windowWidth}`)
displayA.textContent = `Height: ${windowHeight}, Width: ${windowWidth}` */

const padAWidth = padA.offsetWidth;
const padAHeight = padA.offsetHeight;

const padBWidth = padB.offsetWidth;
const padBHeight = padB.offsetHeight;

function normalize(value, min, max) {
  return (value - min) / (max - min);
};

padA.addEventListener('mousemove', e => {
  const rawInput = new THREE.Vector2(e.x, e.y)
  const relativeInput = rawInput.sub(centerA)
  const clampedInput = relativeInput.clampLength(0, 50)
  displayA.textContent = `${clampedInput.x}, ${clampedInput.y}`;
});

padB.addEventListener('mousemove', e => {
  const rawInput = new THREE.Vector2(e.x, e.y)
  const relativeInput = rawInput.sub(centerB)
  const clampedInput = relativeInput.clampLength(0, 50)
  displayB.textContent = `${clampedInput.x}, ${clampedInput.y}`;
})

padA.addEventListener('touchmove', e => {
  e.preventDefault();
  const rawInput = new THREE.Vector2(e.targetTouches[0].clientX, e.targetTouches[0].clientY)
  const relativeInput = rawInput.sub(centerA)
  const clampedInput = relativeInput.clampLength(0, 50)
  displayA.textContent = `${clampedInput.x}, ${clampedInput.y}`;
})

padB.addEventListener('touchmove', e => {
  e.preventDefault();
  const rawInput = new THREE.Vector2(e.targetTouches[0].clientX, e.targetTouches[0].clientY)
  const relativeInput = rawInput.sub(centerB)
  const clampedInput = relativeInput.clampLength(0, 50)
  displayB.textContent = `${clampedInput.x}, ${clampedInput.y}`;
})
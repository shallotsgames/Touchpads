import * as THREE from 'three';

/* Usage example:
const trackpads = new Trackpads('left-pad', 'right-pad', './path/to/image.png', 'pad-image');
*/

class Trackpads {
    constructor(padAStyleName, padBStyleName, imagePath, imageStyleName, imageAltText) {

        // Create pad elements
        this.padA = document.createElement("div");
        this.padA.classList.add(padAStyleName);
        document.body.appendChild(this.padA);

        this.padB = document.createElement("div");
        this.padB.classList.add(padBStyleName);
        document.body.appendChild(this.padB);

        // Add images to pads if imagePath is provided
        if (imagePath) {
            const imageA = document.createElement("img");
            imageA.src = imagePath;
            if (imageStyleName) {
                imageA.classList.add(imageStyleName);
            }
            if (imageAltText) {
                imageA.alt = imageAltText;
            }
            this.padA.appendChild(imageA);

            const imageB = document.createElement("img");
            imageB.src = imagePath;
            if (imageStyleName) {
                imageB.classList.add(imageStyleName);
            }
            if (imageAltText) {
                imageB.alt = imageAltText;
            }
            this.padB.appendChild(imageB);
        }

        // Calculate centers
        this.centerA = this.findElementCenter(this.padA);
        this.centerB = this.findElementCenter(this.padB);

        // Boolean to start/stop camera update
        this.isCameraMoving = false

        // Initialize event listeners
        this.initEventListeners();
    }

    findElementCenter(element) {
        const rect = element.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const x = rect.left + Math.round(width / 2);
        const y = rect.top + Math.round(height / 2);
        const center = new THREE.Vector2(x, y);
        return center;
    }

    initEventListeners() {
        // Mouse events for padA
        this.padA.addEventListener('mousemove', (e) => {
            const rawInput = new THREE.Vector2(e.x, e.y);
            const relativeInput = rawInput.sub(this.centerA);
            const clampedInput = relativeInput.clampLength(0, 50);
            console.log(`${clampedInput.x}, ${clampedInput.y}`)
        });

        this.padA.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.isCameraMoving = true
            console.log("padA start")
        });

        this.padA.addEventListener('mouseup', (e) => {
            e.preventDefault();
            this.isCameraMoving = false
            console.log("padA end")
        });

        // Mouse events for padB
        this.padB.addEventListener('mousemove', (e) => {
            const rawInput = new THREE.Vector2(e.x, e.y);
            const relativeInput = rawInput.sub(this.centerB);
            const clampedInput = relativeInput.clampLength(0, 50);
            console.log(`${clampedInput.x}, ${clampedInput.y}`)
        });

        this.padB.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.isCameraMoving = true
            console.log("padB start")
        });

        this.padB.addEventListener('mouseup', (e) => {
            e.preventDefault();
            this.isCameraMoving = false
            console.log("padB end")
        });

        // Touch events for padA
        this.padA.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const rawInput = new THREE.Vector2(e.targetTouches[0].clientX, e.targetTouches[0].clientY);
            const relativeInput = rawInput.sub(this.centerA);
            const clampedInput = relativeInput.clampLength(0, 50);
            console.log(`${clampedInput.x}, ${clampedInput.y}`)
        });

        this.padA.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.isCameraMoving = true
            console.log("padA start")
        });

        this.padA.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.isCameraMoving = false
            console.log("padA end")
        });

        // Touch events for padB
        this.padB.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const rawInput = new THREE.Vector2(e.targetTouches[0].clientX, e.targetTouches[0].clientY);
            const relativeInput = rawInput.sub(this.centerB);
            const clampedInput = relativeInput.clampLength(0, 50);
            console.log(`${clampedInput.x}, ${clampedInput.y}`)
        });

        this.padB.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.isCameraMoving = true
            console.log("padB start")
        });

        this.padB.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.isCameraMoving = false
            console.log("padB end")
        });
    }
}

export default Trackpads;
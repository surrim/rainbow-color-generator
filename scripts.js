function generateColors() {
	const numberColorsInput = document.getElementById('numberColorsInput')
	const hueInput = document.getElementById('hueInput');
	const colorContainer = document.getElementById('colorContainer');
	const jsonContainer = document.getElementById('jsonContainer');
	const hue = parseInt(hueInput.value);
	const numberColors = parseInt(numberColorsInput.value);
	const colors = [];

	hueInput.title = hue;
	colorContainer.innerHTML = '';
	for (let i = 0; i < numberColors; i++) {
		const newHue = (hue + (i * 360 / numberColors)) % 360;
		const colorBox = document.createElement('div');

		color = hslToRgb(newHue, 100, 50);
		colors.push(color);
		colorBox.className = 'color-box';
		colorBox.style.backgroundColor = `hsl(${newHue}, 100%, 50%)`;
		colorBox.textContent = color;
		colorContainer.appendChild(colorBox);
	}
	jsonContainer.innerHTML = `colors = ${JSON.stringify(colors, null, 4)};`;
}

function hslToRgb(h, s, l) {
	s /= 100;
	l /= 100;
	const hueToRgb = (p, q, t) => {
		if (t < 0) t += 1;
		if (t > 1) t -= 1;
		if (t < 1 / 6) return p + (q - p) * 6 * t;
		if (t < 1 / 2) return q;
		if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
		return p;
	}
	const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
	const p = 2 * l - q;
	const r = hueToRgb(p, q, h / 360 + 1 / 3) * 255;
	const g = hueToRgb(p, q, h / 360)         * 255;
	const b = hueToRgb(p, q, (h - 120) / 360) * 255;
	const hex = (Math.round(r) << 16) | (Math.round(g) << 8) | Math.round(b);
	return '#' + (0x1000000 + hex).toString(16).slice(1);
}

document.addEventListener("DOMContentLoaded", generateColors);

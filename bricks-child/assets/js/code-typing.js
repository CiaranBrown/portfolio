/**
 * Code typing: reveals the snippet in each .code-window character by character
 * the first time it is 30% in view.
 *
 * The full code is already in the HTML, so screen readers and search engines
 * always get the finished text. Reduced motion skips the animation.
 */
(() => {
	const windows = document.querySelectorAll('.code-window[data-typing]');
	if (!windows.length) return;

	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const CHAR_DELAY = 28;
	const LINE_PAUSE = 250;
	const BLOCK_PAUSE = 500;

	const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

	async function type(win) {
		const code = win.querySelector('.code-window__body');
		const status = win.querySelector('.code-window__status-text');
		const lines = [...code.querySelectorAll('.code-window__line')];
		const caret = document.createElement('span');
		caret.className = 'code-window__caret';
		caret.setAttribute('aria-hidden', 'true');

		// Keep the finished text for assistive tech; animate a hidden copy.
		code.setAttribute('aria-hidden', 'true');
		const fullText = lines.map((line) => line.textContent).join('\n');
		const srCopy = document.createElement('pre');
		srCopy.className = 'screen-reader-text';
		srCopy.textContent = fullText;
		win.append(srCopy);

		const originals = lines.map((line) => line.textContent);
		lines.forEach((line) => { line.textContent = ''; });

		win.dataset.state = 'typing';
		if (status) status.textContent = 'Typing…';

		for (const [i, line] of lines.entries()) {
			line.toggleAttribute('data-active', true);
			line.append(caret);
			for (const char of originals[i]) {
				caret.before(char);
				await wait(CHAR_DELAY);
			}
			line.removeAttribute('data-active');
			await wait(originals[i].trim() === '}' ? BLOCK_PAUSE : LINE_PAUSE);
		}

		win.dataset.state = 'saved';
		if (status) status.textContent = 'Saved';
	}

	if (reduceMotion) return;

	const observer = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;
			observer.unobserve(entry.target);
			type(entry.target);
		});
	}, { threshold: 0.3 });

	windows.forEach((win) => observer.observe(win));
})();

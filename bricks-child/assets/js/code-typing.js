/**
 * Code typing: types out the snippet in each .code-window[data-typing] when it
 * comes into view, and types it again each time it reappears (for example when
 * its tab is reopened).
 *
 * Lines with data-applies="token" add that token to the data-applied list of
 * the matching card (.demo-code__card in the same .demo-code), so the card picks
 * up each style as its line is typed. The window gets data-state="typing" and
 * then "saved", and .code-window__status-text says so.
 *
 * The finished code is always in a screen-reader-only copy, so assistive tech
 * and search engines get the full text. Reduced motion: shown finished.
 */
(() => {
	const windows = document.querySelectorAll('.code-window[data-typing]');
	if (!windows.length) return;

	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const CHAR_DELAY = 18;
	const LINE_PAUSE = 140;
	const BLOCK_PAUSE = 320;

	const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

	windows.forEach((win) => {
		const code = win.querySelector('.code-window__body');
		const status = win.querySelector('.code-window__status-text');

		// A snippet from a plain text field (e.g. an ACF textarea) arrives as one
		// block of text: split it into one .code-window__line per line first.
		if (!code.querySelector('.code-window__line')) {
			const source = code.textContent.replace(/^\n+|\s+$/g, '');
			code.textContent = '';
			source.split('\n').forEach((text, i) => {
				const line = document.createElement('span');
				line.className = 'code-window__line';
				line.textContent = text;
				code.append(i ? '\n' : '', line);
			});
		}

		const lines = [...code.querySelectorAll('.code-window__line')];
		const originals = lines.map((line) => line.textContent);
		const card = win.closest('.demo-code')?.querySelector('.demo-code__card');
		const caret = document.createElement('span');
		caret.className = 'code-window__caret';
		caret.setAttribute('aria-hidden', 'true');
		let run = 0;

		// Keep the finished text for assistive tech; animate the visible copy.
		code.setAttribute('aria-hidden', 'true');
		const srCopy = document.createElement('pre');
		srCopy.className = 'screen-reader-text';
		srCopy.textContent = originals.join('\n');
		win.append(srCopy);

		const setStatus = (state, text) => {
			win.dataset.state = state;
			if (status) status.textContent = text;
		};

		const finish = () => {
			lines.forEach((line, i) => { line.textContent = originals[i]; });
			if (card) card.dataset.applied = lines.map((line) => line.dataset.applies).filter(Boolean).join(' ');
			setStatus('saved', 'Saved');
		};

		async function type() {
			const id = ++run;
			lines.forEach((line) => { line.textContent = ''; });
			if (card) card.dataset.applied = '';
			setStatus('typing', 'Typing…');

			for (const [i, line] of lines.entries()) {
				if (id !== run) return;
				line.toggleAttribute('data-active', true);
				line.append(caret);
				for (const char of originals[i]) {
					if (id !== run) return;
					caret.before(char);
					await wait(CHAR_DELAY);
				}
				line.removeAttribute('data-active');
				if (card && line.dataset.applies) {
					card.dataset.applied = `${card.dataset.applied} ${line.dataset.applies}`.trim();
				}
				await wait(originals[i].trim().endsWith('}') ? BLOCK_PAUSE : LINE_PAUSE);
			}
			if (id !== run) return;
			caret.remove();
			setStatus('saved', 'Saved');
		}

		if (reduceMotion) {
			finish();
			return;
		}

		new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					type();
				} else {
					run++; // stop the current run; it starts again next time
				}
			});
		}, { threshold: 0.3 }).observe(win);
	});
})();

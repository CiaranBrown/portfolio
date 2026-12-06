/**
 * Copy email: copies the address from [data-copy-email] buttons and announces it.
 * While "Copied" shows, the button's icon (data-glyph) turns into a tick.
 */
(() => {
	document.querySelectorAll('[data-copy-email]').forEach((button) => {
		const label = button.querySelector('.copy-email__label') || button;
		const original = label.textContent;
		const glyph = button.dataset.glyph;
		let timer;
		const live = document.createElement('span');
		live.className = 'screen-reader-text';
		live.setAttribute('aria-live', 'polite');
		button.after(live);

		button.addEventListener('click', async () => {
			try {
				await navigator.clipboard.writeText(button.dataset.copyEmail);
				label.textContent = 'Copied';
				live.textContent = 'Email address copied';
				if (glyph) button.dataset.glyph = 'check';
				clearTimeout(timer);
				timer = setTimeout(() => {
					label.textContent = original;
					live.textContent = '';
					if (glyph) button.dataset.glyph = glyph;
				}, 2000);
			} catch {
				window.location.href = `mailto:${button.dataset.copyEmail}`;
			}
		});
	});
})();

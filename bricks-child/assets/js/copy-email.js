/**
 * Copy email: copies the address from [data-copy-email] buttons and announces it.
 */
(() => {
	document.querySelectorAll('[data-copy-email]').forEach((button) => {
		const label = button.querySelector('.copy-email__label') || button;
		const original = label.textContent;
		const live = document.createElement('span');
		live.className = 'screen-reader-text';
		live.setAttribute('aria-live', 'polite');
		button.after(live);

		button.addEventListener('click', async () => {
			try {
				await navigator.clipboard.writeText(button.dataset.copyEmail);
				label.textContent = 'Copied';
				live.textContent = 'Email address copied';
				setTimeout(() => {
					label.textContent = original;
					live.textContent = '';
				}, 2000);
			} catch {
				window.location.href = `mailto:${button.dataset.copyEmail}`;
			}
		});
	});
})();

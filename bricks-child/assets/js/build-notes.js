/**
 * Build notes: process steps.
 *
 * Each .bn-step has a toggle button (aria-expanded, aria-controls) for one
 * .bn-panel in the stage. One step is always open.
 * - Desktop (992px and up): while the section is in view the steps advance on
 *   their own as the progress bar fills (10 seconds each). Choosing a step
 *   restarts the bar from that step; the pause button stops the auto-advance
 *   altogether (WCAG 2.2.2).
 * The stage gets --bn-dir (1 forward, -1 back) so the new picture slides in
 * from the side it comes from.
 * - Smaller screens: the toggles become a row of chips, with previous and next
 *   buttons under the picture. No auto-advance.
 * Reduced motion: no auto-advance.
 */
( () => {
	const reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	const desktop = window.matchMedia( '(min-width: 992px)' );

	document.querySelectorAll( '.bn-process__body' ).forEach( ( body ) => {
		const steps = [ ...body.querySelectorAll( '.bn-step' ) ];
		const toggles = steps.map( ( step ) => step.querySelector( '.bn-step__toggle' ) );
		const panels = toggles.map( ( toggle ) => document.getElementById( toggle.getAttribute( 'aria-controls' ) ) );
		const count = body.querySelector( '.bn-stage__count' );
		const pause = body.querySelector( '.bn-stage__pause' );
		const total = String( steps.length ).padStart( 2, '0' );
		let current = 0;
		let paused = reduceMotion;
		let inView = false;

		const play = () => {
			const step = steps[ current ];
			step.classList.remove( 'is-playing' );
			if ( paused || ! inView || ! desktop.matches ) return;
			void step.offsetWidth; // restart the progress animation
			step.classList.add( 'is-playing' );
		};

		const open = ( index, focus = false, dir = Math.sign( index - current ) || 1 ) => {
			body.style.setProperty( '--bn-dir', dir );
			current = ( index + steps.length ) % steps.length;
			steps.forEach( ( step, i ) => {
				const on = i === current;
				step.classList.toggle( 'is-active', on );
				step.classList.remove( 'is-playing' );
				toggles[ i ].setAttribute( 'aria-expanded', String( on ) );
				panels[ i ].hidden = ! on;
			} );
			if ( count ) count.textContent = `${ String( current + 1 ).padStart( 2, '0' ) } / ${ total }`;
			// Keep the chosen chip in view on phones without scrolling the page.
			const row = toggles[ current ].closest( '.bn-steps' );
			if ( row && row.scrollWidth > row.clientWidth ) {
				row.scrollTo( { left: steps[ current ].offsetLeft - row.offsetLeft - 16, behavior: reduceMotion ? 'auto' : 'smooth' } );
			}
			if ( focus ) toggles[ current ].focus();
			play();
		};

		toggles.forEach( ( toggle, i ) => toggle.addEventListener( 'click', () => open( i ) ) );

		steps.forEach( ( step, i ) => {
			step.querySelector( '.bn-step__progress' )?.addEventListener( 'animationend', () => {
				if ( step.classList.contains( 'is-playing' ) ) open( i + 1, false, 1 );
			} );
		} );

		body.querySelector( '.bn-stage__prev' )?.addEventListener( 'click', () => open( current - 1, false, -1 ) );
		body.querySelector( '.bn-stage__next' )?.addEventListener( 'click', () => open( current + 1, false, 1 ) );

		const setPaused = ( value ) => {
			paused = value;
			if ( pause ) {
				pause.setAttribute( 'aria-pressed', String( value ) );
				pause.setAttribute( 'aria-label', value ? 'Play the steps' : 'Pause the steps' );
			}
			play();
		};
		pause?.addEventListener( 'click', () => setPaused( ! paused ) );
		if ( reduceMotion ) setPaused( true );

		// Arrow keys move between the toggles, as in a tab list.
		body.addEventListener( 'keydown', ( event ) => {
			const at = toggles.indexOf( document.activeElement );
			if ( at < 0 ) return;
			const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
			let next = null;
			if ( event.key in keys ) next = at + keys[ event.key ];
			if ( event.key === 'Home' ) next = 0;
			if ( event.key === 'End' ) next = steps.length - 1;
			if ( next === null ) return;
			event.preventDefault();
			open( next, true );
		} );

		new IntersectionObserver( ( entries ) => {
			inView = entries[ 0 ].isIntersecting;
			play();
		}, { threshold: 0.4 } ).observe( body );

		desktop.addEventListener( 'change', play );
		open( 0 );
	} );
} )();

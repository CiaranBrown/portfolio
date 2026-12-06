/**
 * "Show don't tell" tabs / accordion.
 *
 * Each .proof-item has a toggle button (aria-expanded, aria-controls) and a
 * detail and panel that are shown or hidden with the hidden attribute.
 * - Desktop (992px and up): one item is always open. While the section is in
 *   view the items advance on their own as the progress bar fills; the CSS
 *   pauses the bar on hover or focus. Choosing an item restarts the bar on
 *   that item and the auto-advance carries on from there.
 * - Smaller screens: an accordion; tapping the open item closes it.
 * Counters ([data-count-to]) and speed bars ([data-size]) animate each time
 * their panel opens, and the typed field in tab 01 gets its text width
 * (--_w) so the CSS can widen it letter by letter with the caret following.
 * Reduced motion: no auto-advance, values shown at once.
 */
( () => {
	const reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	const desktop = window.matchMedia( '(min-width: 992px)' );

	const format = ( n ) => Math.round( n ).toLocaleString( 'en-GB' );

	function runCounters( panel ) {
		panel.querySelectorAll( '.demo-acf__input span' ).forEach( ( el ) => {
			el.style.setProperty( '--_w', `${ el.scrollWidth }px` );
		} );

		panel.querySelectorAll( '[data-count-to]' ).forEach( ( el ) => {
			const target = Number( el.dataset.countTo );
			const suffix = el.dataset.countSuffix || '';
			if ( ! target ) return;
			if ( reduceMotion ) {
				el.textContent = format( target ) + suffix;
				return;
			}
			const start = performance.now();
			const duration = 1400;
			const tick = ( now ) => {
				const t = Math.min( 1, ( now - start ) / duration );
				el.textContent = format( target * ( 1 - Math.pow( 1 - t, 3 ) ) ) + suffix;
				if ( t < 1 ) requestAnimationFrame( tick );
			};
			requestAnimationFrame( tick );
		} );

		panel.querySelectorAll( '[data-size]' ).forEach( ( el ) => {
			el.style.setProperty( '--size', '0' );
			requestAnimationFrame( () => requestAnimationFrame( () => el.style.setProperty( '--size', el.dataset.size ) ) );
		} );
	}

	document.querySelectorAll( '.proof-tabs__body' ).forEach( ( body ) => {
		const items = [ ...body.querySelectorAll( '.proof-item' ) ];
		let autoplay = ! reduceMotion;
		let inView = false;

		const parts = ( item ) => ( {
			toggle: item.querySelector( '.proof-item__toggle' ),
			detail: item.querySelector( '.proof-item__detail' ),
			panel: item.querySelector( '.proof-item__panel' ),
			progress: item.querySelector( '.proof-item__progress' ),
		} );

		const setOpen = ( item, open ) => {
			const { toggle, detail, panel } = parts( item );
			item.classList.toggle( 'is-active', open );
			item.classList.remove( 'is-playing' );
			toggle.setAttribute( 'aria-expanded', String( open ) );
			if ( detail ) detail.hidden = ! open;
			if ( panel ) {
				panel.hidden = ! open;
				if ( open ) runCounters( panel );
			}
		};

		const play = ( item ) => {
			if ( ! autoplay || ! inView || ! desktop.matches ) return;
			item.classList.remove( 'is-playing' );
			void item.offsetWidth; // restart the progress animation
			item.classList.add( 'is-playing' );
		};

		const open = ( index ) => {
			items.forEach( ( item, i ) => setOpen( item, i === index ) );
			play( items[ index ] );
		};

		items.forEach( ( item, i ) => {
			const { toggle, progress } = parts( item );

			toggle.addEventListener( 'click', () => {
				const isOpen = item.classList.contains( 'is-active' );
				if ( isOpen && ! desktop.matches ) {
					setOpen( item, false );
					return;
				}
				open( i );
			} );

			if ( progress ) {
				progress.addEventListener( 'animationend', () => {
					if ( autoplay && item.classList.contains( 'is-playing' ) ) {
						open( ( i + 1 ) % items.length );
					}
				} );
			}
		} );

		// Arrow keys move between the toggles, as in a tab list.
		body.addEventListener( 'keydown', ( event ) => {
			const toggles = items.map( ( item ) => parts( item ).toggle );
			const current = toggles.indexOf( document.activeElement );
			if ( current < 0 ) return;
			const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
			let next = null;
			if ( event.key in keys ) next = ( current + keys[ event.key ] + toggles.length ) % toggles.length;
			if ( event.key === 'Home' ) next = 0;
			if ( event.key === 'End' ) next = toggles.length - 1;
			if ( next === null ) return;
			event.preventDefault();
			toggles[ next ].focus();
		} );

		new IntersectionObserver( ( entries ) => {
			inView = entries[ 0 ].isIntersecting;
			const active = items.find( ( item ) => item.classList.contains( 'is-active' ) );
			if ( inView && active && ! active.classList.contains( 'is-playing' ) ) play( active );
		}, { threshold: 0.4 } ).observe( body );

		desktop.addEventListener( 'change', () => {
			if ( desktop.matches && ! items.some( ( item ) => item.classList.contains( 'is-active' ) ) ) open( 0 );
		} );

		// Start with the first item open.
		items.forEach( ( item, i ) => setOpen( item, i === 0 ) );

		// Web fonts change the typed text's width: measure again once they load.
		document.fonts?.ready.then( () => {
			body.querySelectorAll( '.demo-acf__input span' ).forEach( ( el ) => {
				if ( el.offsetParent ) el.style.setProperty( '--_w', `${ el.scrollWidth }px` );
			} );
		} );
	} );
} )();

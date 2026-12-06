/**
 * Before/after slider. Adds an invisible range input over each .ba-compare
 * and keeps the --pos custom property (0–100%) in step with it, so mouse,
 * touch and keyboard all move the divider. Without JavaScript the images
 * simply show split down the middle.
 */
( () => {
	document.querySelectorAll( '.ba-compare' ).forEach( ( box ) => {
		const range = document.createElement( 'input' );
		range.type = 'range';
		range.min = '0';
		range.max = '100';
		range.value = '50';
		range.className = 'ba-compare__range';
		range.setAttribute( 'aria-label', box.dataset.label || 'Compare the old and new designs' );
		range.setAttribute( 'aria-valuetext', 'Divider at 50%' );

		const update = () => {
			box.style.setProperty( '--pos', range.value + '%' );
			range.setAttribute( 'aria-valuetext', 'Divider at ' + range.value + '%' );
		};

		range.addEventListener( 'input', update );
		box.append( range );
	} );
} )();

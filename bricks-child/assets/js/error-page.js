/**
 * 404 page: show the address that wasn't found in the terminal card.
 * Path only, inserted as text.
 */
( function () {
	var target = document.querySelector( '[data-nf-path]' );
	if ( ! target ) {
		return;
	}
	var path = window.location.pathname;
	try {
		path = decodeURI( path );
	} catch ( e ) {} // keep the encoded form if it isn't valid
	target.textContent = window.location.host + ( path.length > 60 ? path.slice( 0, 57 ) + '…' : path );
} )();

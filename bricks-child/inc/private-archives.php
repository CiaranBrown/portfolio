<?php
/**
 * Hide WordPress pages this site doesn't use.
 *
 * The site has no search box and one author, so the default search results
 * (/?s=) and author archives (/author/…, /?author=1) only expose an unstyled
 * template and the login name. Send both to the home page instead.
 *
 * @package Portfolio
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'template_redirect',
	function () {
		if ( is_admin() || wp_doing_ajax() ) {
			return;
		}
		if ( is_search() || is_author() || isset( $_GET['author'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only redirect check.
			wp_safe_redirect( home_url( '/' ), 301 );
			exit;
		}
	},
	1
);

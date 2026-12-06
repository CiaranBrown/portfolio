<?php
/**
 * ACF setup: options page and JSON sync.
 *
 * @package Portfolio
 */

defined( 'ABSPATH' ) || exit;

/**
 * Site options (availability, contact email, CV file) live on one options page,
 * so they can be changed without editing any template.
 */
add_action(
	'acf/init',
	function () {
		if ( ! function_exists( 'acf_add_options_page' ) ) {
			return;
		}

		acf_add_options_page(
			array(
				'page_title' => __( 'Site options', 'portfolio' ),
				'menu_slug'  => 'site-options',
				'capability' => 'manage_options',
				'icon_url'   => 'dashicons-admin-generic',
			)
		);
	}
);

/** Save field groups as JSON in the theme so they are version-controlled. */
add_filter(
	'acf/settings/save_json',
	function () {
		return PORTFOLIO_DIR . '/acf-json';
	}
);

/** Load field groups from the same folder. */
add_filter(
	'acf/settings/load_json',
	function ( $paths ) {
		$paths[] = PORTFOLIO_DIR . '/acf-json';
		return $paths;
	}
);

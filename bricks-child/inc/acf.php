<?php
/**
 * ACF setup: options page and JSON sync.
 *
 * @package Portfolio
 */

defined( 'ABSPATH' ) || exit;

/**
 * Site Settings: contact details, logos, social links, legal text,
 * availability and the CV file live on one options page, so they can be
 * changed without editing any template. Fields: acf-json/group_6b0eaad48b9f7.json.
 */
add_action(
	'acf/init',
	function () {
		if ( ! function_exists( 'acf_add_options_page' ) ) {
			return;
		}

		acf_add_options_page(
			array(
				'page_title' => __( 'Site Settings', 'portfolio' ),
				'menu_title' => __( 'Site Settings', 'portfolio' ),
				'menu_slug'  => 'site-settings',
				'capability' => 'edit_posts',
				'redirect'   => false,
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

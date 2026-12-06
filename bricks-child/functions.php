<?php
/**
 * Portfolio child theme setup.
 *
 * @package Portfolio
 */

defined( 'ABSPATH' ) || exit;

define( 'PORTFOLIO_VERSION', '0.1.0' );
define( 'PORTFOLIO_DIR', get_stylesheet_directory() );
define( 'PORTFOLIO_URI', get_stylesheet_directory_uri() );

require_once PORTFOLIO_DIR . '/inc/post-types.php';
require_once PORTFOLIO_DIR . '/inc/acf.php';

/**
 * Enqueue component styles and scripts on the front end only.
 * Bricks loads the builder in its own context, so skip it there.
 */
add_action(
	'wp_enqueue_scripts',
	function () {
		if ( function_exists( 'bricks_is_builder_main' ) && bricks_is_builder_main() ) {
			return;
		}

		foreach ( glob( PORTFOLIO_DIR . '/assets/css/components/*.css' ) as $file ) {
			$name = basename( $file, '.css' );
			wp_enqueue_style(
				"portfolio-{$name}",
				PORTFOLIO_URI . "/assets/css/components/{$name}.css",
				array(),
				PORTFOLIO_VERSION
			);
		}

		wp_enqueue_script( 'portfolio-code-typing', PORTFOLIO_URI . '/assets/js/code-typing.js', array(), PORTFOLIO_VERSION, array( 'strategy' => 'defer' ) );
		wp_enqueue_script( 'portfolio-copy-email', PORTFOLIO_URI . '/assets/js/copy-email.js', array(), PORTFOLIO_VERSION, array( 'strategy' => 'defer' ) );
	}
);

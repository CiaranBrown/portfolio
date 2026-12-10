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
require_once PORTFOLIO_DIR . '/inc/images.php';
require_once PORTFOLIO_DIR . '/inc/private-archives.php';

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

		// Version each file by its last change, so Cloudflare and browsers fetch updates straight away.
		$ver = function ( $rel ) {
			return (string) filemtime( PORTFOLIO_DIR . $rel );
		};

		wp_enqueue_style( 'portfolio-fonts', PORTFOLIO_URI . '/assets/css/fonts.css', array(), $ver( '/assets/css/fonts.css' ) );
		wp_enqueue_style( 'portfolio-tokens', PORTFOLIO_URI . '/assets/css/tokens.css', array(), $ver( '/assets/css/tokens.css' ) );

		// Page-specific components load only where they are used, so they don't
		// block the first paint everywhere else. Every other component file
		// (header, footer, buttons, icons and any new one) loads on every page.
		$is_front    = is_front_page();
		$is_case     = is_singular( 'case_study' );
		$is_archive  = is_post_type_archive( 'case_study' );
		$is_build    = is_page( 'build-notes' );
		$is_story    = is_page( 'my-story' );
		$only_on     = array(
			'build-notes'  => $is_build,
			'home-hero'    => $is_front,
			'testimonials' => $is_front,
			'why-me'       => $is_front,
			'legal'        => is_page( array( 'privacy-policy', 'cookie-policy', 'terms-and-conditions', 'accessibility' ) ),
			'my-story'     => $is_front || $is_story,
			'home-about'   => $is_front || $is_story,
			'proof-tabs'   => $is_front || $is_case || $is_build,
			'code-window'  => $is_front || $is_case || $is_build,
			'home-work'    => $is_front || $is_case,
			'case-study'   => $is_archive || $is_case || $is_build,
			'portfolio'    => $is_archive,
			'section-head' => $is_front || $is_case || $is_archive || $is_build || $is_story || is_404(),
			'error-page'   => is_404(),
		);

		foreach ( glob( PORTFOLIO_DIR . '/assets/css/components/*.css' ) as $file ) {
			$name = basename( $file, '.css' );
			if ( isset( $only_on[ $name ] ) && ! $only_on[ $name ] ) {
				continue;
			}
			wp_enqueue_style(
				"portfolio-{$name}",
				PORTFOLIO_URI . "/assets/css/components/{$name}.css",
				array(),
				$ver( "/assets/css/components/{$name}.css" )
			);
		}

		if ( $only_on['code-window'] ) {
			wp_enqueue_script( 'portfolio-code-typing', PORTFOLIO_URI . '/assets/js/code-typing.js', array(), $ver( '/assets/js/code-typing.js' ), array( 'strategy' => 'defer' ) );
		}
		if ( $only_on['home-work'] ) {
			wp_enqueue_script( 'portfolio-before-after', PORTFOLIO_URI . '/assets/js/before-after.js', array(), $ver( '/assets/js/before-after.js' ), array( 'strategy' => 'defer' ) );
		}
		if ( $only_on['proof-tabs'] ) {
			wp_enqueue_script( 'portfolio-proof-tabs', PORTFOLIO_URI . '/assets/js/proof-tabs.js', array(), $ver( '/assets/js/proof-tabs.js' ), array( 'strategy' => 'defer' ) );
		}
		wp_enqueue_script( 'portfolio-copy-email', PORTFOLIO_URI . '/assets/js/copy-email.js', array(), $ver( '/assets/js/copy-email.js' ), array( 'strategy' => 'defer' ) );

		if ( is_404() ) {
			wp_enqueue_script( 'portfolio-error-page', PORTFOLIO_URI . '/assets/js/error-page.js', array(), $ver( '/assets/js/error-page.js' ), array( 'strategy' => 'defer' ) );
		}

		if ( is_page( 'build-notes' ) ) {
			wp_enqueue_script( 'portfolio-build-notes', PORTFOLIO_URI . '/assets/js/build-notes.js', array(), $ver( '/assets/js/build-notes.js' ), array( 'strategy' => 'defer' ) );
		}
	}
);

/**
 * Preload the main text font so headings don't swap late.
 */
add_action(
	'wp_head',
	function () {
		printf(
			'<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n",
			esc_url( PORTFOLIO_URI . '/assets/fonts/satoshi-variable.woff2' )
		);
	},
	1
);

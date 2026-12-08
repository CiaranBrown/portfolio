<?php
/**
 * Images: photos are served as WebP.
 *
 * JPEG uploads are converted to WebP before WordPress stores them, so the
 * original and every generated size are WebP. PNG, SVG and ICO files are left
 * alone: they are usually logos, icons or need transparency kept exactly.
 *
 * @package Portfolio
 */

defined( 'ABSPATH' ) || exit;

/**
 * Re-encode an uploaded JPEG as WebP in place.
 *
 * The temp file keeps its path (PHP's upload check needs it), only its bytes,
 * name and type change. Any failure returns the file untouched.
 *
 * @param array $file Upload array from $_FILES or a sideload.
 * @return array
 */
function portfolio_jpeg_upload_to_webp( $file ) {
	if ( ! empty( $file['error'] ) || empty( $file['tmp_name'] ) ) {
		return $file;
	}

	$type = wp_check_filetype_and_ext( $file['tmp_name'], $file['name'] );
	if ( 'image/jpeg' !== ( $type['type'] ?: $file['type'] ) || ! wp_image_editor_supports( array( 'mime_type' => 'image/webp' ) ) ) {
		return $file;
	}

	$editor = wp_get_image_editor( $file['tmp_name'] );
	if ( is_wp_error( $editor ) ) {
		return $file;
	}

	$editor->set_quality( 82 );
	$saved = $editor->save( $file['tmp_name'] . '-webp.webp', 'image/webp' );
	if ( is_wp_error( $saved ) || ! copy( $saved['path'], $file['tmp_name'] ) ) {
		return $file;
	}
	wp_delete_file( $saved['path'] );

	$file['name'] = preg_replace( '/\.jpe?g$/i', '', $file['name'] ) . '.webp';
	$file['type'] = 'image/webp';
	$file['size'] = filesize( $file['tmp_name'] );

	return $file;
}
add_filter( 'wp_handle_upload_prefilter', 'portfolio_jpeg_upload_to_webp' );
add_filter( 'wp_handle_sideload_prefilter', 'portfolio_jpeg_upload_to_webp' );

/**
 * Any JPEG still in the library makes WebP sizes, not JPEG ones.
 */
add_filter(
	'image_editor_output_format',
	function ( $formats ) {
		$formats['image/jpeg'] = 'image/webp';
		return $formats;
	}
);

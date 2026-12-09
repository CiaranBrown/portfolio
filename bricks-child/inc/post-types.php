<?php
/**
 * Custom post types and taxonomies.
 *
 * @package Portfolio
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'init',
	function () {
		register_post_type(
			'case_study',
			array(
				'labels'       => array(
					'name'          => __( 'Portfolio', 'portfolio' ), // also the breadcrumb and archive label
					'singular_name' => __( 'Case study', 'portfolio' ),
					'add_new_item'  => __( 'Add case study', 'portfolio' ),
					'edit_item'     => __( 'Edit case study', 'portfolio' ),
				),
				'public'       => true,
				'has_archive'  => 'portfolio',
				'rewrite'      => array( 'slug' => 'portfolio' ),
				'menu_icon'    => 'dashicons-portfolio',
				'supports'     => array( 'title', 'revisions' ),
				'show_in_rest' => true,
			)
		);

		register_post_type(
			'testimonial',
			array(
				'labels'       => array(
					'name'          => __( 'Testimonials', 'portfolio' ),
					'singular_name' => __( 'Testimonial', 'portfolio' ),
				),
				'public'       => false,
				'show_ui'      => true,
				'menu_icon'    => 'dashicons-format-quote',
				'supports'     => array( 'title' ),
				'show_in_rest' => true,
			)
		);

		register_taxonomy(
			'sector',
			array( 'case_study' ),
			array(
				'labels'            => array(
					'name'          => __( 'Sectors', 'portfolio' ),
					'singular_name' => __( 'Sector', 'portfolio' ),
				),
				'hierarchical'      => true,
				'show_admin_column' => true,
				'show_in_rest'      => true,
				'rewrite'           => array( 'slug' => 'sector' ),
			)
		);
	}
);

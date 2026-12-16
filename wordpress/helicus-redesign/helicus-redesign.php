<?php
/**
 * Plugin Name:       Helicus Redesign
 * Description:       Adds the "Helicus Redesign" page template: the redesigned header, footer, styles and scripts. Page content goes in a Custom HTML block (see wordpress/page-content in the repository).
 * Version:           1.0.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            Helicus
 * License:           GPL-2.0-or-later
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'HELICUS_REDESIGN_VERSION', '1.0.0' );
define( 'HELICUS_REDESIGN_TEMPLATE', 'helicus-redesign.php' );

/** Offer the template in Page → Template. */
add_filter( 'theme_page_templates', function ( $templates ) {
	$templates[ HELICUS_REDESIGN_TEMPLATE ] = 'Helicus Redesign';
	return $templates;
} );

function helicus_redesign_is_active() {
	return is_singular( 'page' ) && get_page_template_slug( get_queried_object_id() ) === HELICUS_REDESIGN_TEMPLATE;
}

/** Use the plugin's template file for those pages. */
add_filter( 'template_include', function ( $template ) {
	if ( helicus_redesign_is_active() ) {
		return plugin_dir_path( __FILE__ ) . 'templates/helicus-redesign.php';
	}
	return $template;
}, 99 );

/** Styles and scripts for the template; theme and page-builder styles are removed so they can't clash. */
add_action( 'wp_enqueue_scripts', function () {
	if ( ! helicus_redesign_is_active() ) {
		return;
	}
	$url = plugin_dir_url( __FILE__ ) . 'assets/';
	wp_enqueue_style( 'helicus-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@200;300;400;500&display=swap', array(), null );
	wp_enqueue_style( 'helicus-redesign', $url . 'css/style.css', array(), HELICUS_REDESIGN_VERSION );
	wp_enqueue_script( 'helicus-redesign', $url . 'js/main.js', array(), HELICUS_REDESIGN_VERSION, array( 'strategy' => 'defer', 'in_footer' => false ) );
}, 20 );

/** Block-theme font faces, global styles, Additional CSS and emoji scripts are not needed on these pages. */
add_action( 'wp', function () {
	if ( ! helicus_redesign_is_active() ) {
		return;
	}
	remove_action( 'wp_head', 'wp_print_font_faces', 50 );
	remove_action( 'wp_head', 'wp_custom_css_cb', 101 ); // Customizer "Additional CSS" is for the old pages only.
	remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
	remove_action( 'wp_print_styles', 'print_emoji_styles' );
	remove_action( 'wp_enqueue_scripts', 'wp_enqueue_global_styles' );
	remove_action( 'wp_footer', 'wp_enqueue_global_styles', 1 );
} );

add_action( 'wp_print_styles', function () {
	if ( ! helicus_redesign_is_active() ) {
		return;
	}
	global $wp_styles;
	$keep = array( 'helicus-fonts', 'helicus-redesign', 'admin-bar', 'dashicons' );
	foreach ( (array) $wp_styles->queue as $handle ) {
		if ( ! in_array( $handle, $keep, true ) ) {
			wp_dequeue_style( $handle );
		}
	}
}, 100 );

add_action( 'wp_print_scripts', function () {
	if ( ! helicus_redesign_is_active() ) {
		return;
	}
	global $wp_scripts;
	$theme_dirs = array( get_template_directory_uri(), get_stylesheet_directory_uri() );
	foreach ( (array) $wp_scripts->queue as $handle ) {
		$src = isset( $wp_scripts->registered[ $handle ] ) ? (string) $wp_scripts->registered[ $handle ]->src : '';
		foreach ( $theme_dirs as $dir ) {
			if ( $src && strpos( $src, $dir ) === 0 ) {
				wp_dequeue_script( $handle );
			}
		}
	}
}, 100 );

/** Shared header and footer markup. */
function helicus_redesign_partial( $name ) {
	$file = plugin_dir_path( __FILE__ ) . 'partials/' . $name . '.html';
	if ( is_readable( $file ) ) {
		echo file_get_contents( $file ); // phpcs:ignore WordPress.Security.EscapeOutput -- static, trusted markup shipped with the plugin.
	}
}

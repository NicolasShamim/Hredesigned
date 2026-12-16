<?php
/**
 * Template for pages using "Helicus Redesign".
 * Renders the redesigned header and footer around the page content.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="theme-color" content="#0a0e1a">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'helicus-redesign' ); ?>>
<?php wp_body_open(); ?>
<?php helicus_redesign_partial( 'header' ); ?>
<main id="main">
<?php
while ( have_posts() ) {
	the_post();
	the_content();
}
?>
</main>
<?php helicus_redesign_partial( 'footer' ); ?>
<?php wp_footer(); ?>
</body>
</html>

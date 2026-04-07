const mix = require('laravel-mix');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Winter CMS theme. By default, we are compiling the Sass
 | file for the theme as well as bundling up all the JS files.
 |
 */

// Jezz Theme Assets
mix.js('themes/jezz-theme/assets/src/js/app.js', 'themes/jezz-theme/assets/js/theme.js')
   .sass('themes/jezz-theme/assets/src/scss/app.scss', 'themes/jezz-theme/assets/css/theme.css')
   .options({
       processCssUrls: false
   });

// Enable source maps in development
if (!mix.inProduction()) {
    mix.sourceMaps();
}

// Version assets in production
if (mix.inProduction()) {
    mix.version();
}

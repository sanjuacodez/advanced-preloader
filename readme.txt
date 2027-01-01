=== Advanced Preloader – Loading Screen & Page Loader ===
Contributors: sanju-shankar
Tags: preloader, loading screen, page loader, loader animation, spinner
Requires at least: 5.0
Tested up to: 7.2
Requires PHP: 7.0
Stable tag: 1.5.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Custom preloader and loading screen for WordPress: CSS loaders, logo or text, display rules, a Skip button and a failsafe so it never gets stuck.

== Description ==

Advanced Preloader adds a custom preloader (a loading screen or page loader) to your WordPress site. Choose one of six built-in CSS loaders, use your own logo or image, show a message, and decide where and when it appears, all from one settings screen with a live preview.

Created by [Sanjay Shankar](https://sanjayshankar.me).

= What is a preloader? =

A preloader, also called a loading screen or page loader, is an animation or message that covers the page while it loads and then fades away. Advanced Preloader lets you add one without writing code.

= What you can do with it =

* Show a branded loading screen with your own logo or image
* Use a simple spinner, dual ring, bouncing dots, bars, pulse or progress bar loader in your brand colors
* Show a short message, or a different line from a list each time
* Choose which pages show it, and how often visitors see it

= Key Features =

* Never stuck: failsafe and Skip button (new):
  - Maximum Wait Time: the preloader hides after 10 seconds (you choose how long) even if a slow script, image or iframe keeps the page from finishing
  - CSS fallback: it still disappears when JavaScript is blocked, delayed by an optimization plugin or broken
  - Optional Skip button, so visitors can close the loading screen themselves

* Built-in CSS Loaders:
  - 6 animated loaders: Spinner, Dual Ring, Bouncing Dots, Bars, Pulse and Progress Bar
  - Pick one visually, set its color and size, and optionally add text
  - Pure CSS, no image upload needed, and gentler for visitors who prefer reduced motion

* Display Rules:
  - Show on every page, the homepage only, only on selected pages, or everywhere except selected pages
  - Show on every page load, once per visit, or on the first visit only
  - Optionally hide it for logged-in users
  - Works with page caching plugins

* Multiple Display Options:
  - Choose between Image, Text, Image + Text, Loader, or Loader + Text
  - Four layout options: Image Over Text, Image Left to Text, Image Right to Text, Image Below Text

* Customizable Design:
  - Background and text color customization
  - Upload your own preloader image
  - Add custom HTML text with multiple lines
  - Random text line display option

* Performance Optimization:
  - Lightweight and fast loading
  - CSS animations for smooth performance
  - Customizable animation speed
  - Delay time configuration

* Responsive Preview:
  - Live preview in admin panel
  - Laptop-style responsive preview window
  - Real-time updates as you customize

* Advanced Controls:
  - Enable/disable preloader with one click
  - Media uploader integration
  - Color picker for easy color selection

== External services ==

Used only when an admin chooses to. Visitors never trigger them.

* **Newsletter (Brevo):** when an admin clicks Subscribe, their email, first name and the plugin name are sent to Brevo. [Terms](https://www.brevo.com/legal/termsofuse/), [Privacy](https://www.brevo.com/legal/privacypolicy/)
* **Deactivation survey (Google Apps Script):** when an admin clicks Send & deactivate, the reason, comment, plugin, WordPress, WooCommerce and PHP versions, admin language and, if the contact box is ticked, their name and email are sent to the author's Google Sheet. [Terms](https://policies.google.com/terms), [Privacy](https://policies.google.com/privacy)

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins/advanced-preloader` directory, or install the plugin through the WordPress plugins screen directly.
2. Activate the plugin through the 'Plugins' screen in WordPress
3. Go to **Preloader** in the admin menu to configure the plugin
4. Customize your preloader settings and enjoy!

== Frequently Asked Questions ==

= Why is my WordPress preloader stuck and never goes away? =
A preloader normally hides when your page has finished loading. If something on the page never finishes, such as a slow third-party script, a tracking pixel, an image or an embed that does not answer, the page never reports that it has loaded and the preloader stays on screen. From version 1.5.0 Advanced Preloader stops waiting after the Maximum Wait Time (10 seconds by default) and hides anyway. You can change it in Preloader → Animation → Maximum Wait Time. If a caching or optimization plugin delays JavaScript, or JavaScript is blocked, a built-in CSS fallback hides the preloader a moment after that time.

= How do I add a Skip button to the loading screen? =
Go to Preloader → Animation and tick "Show a Skip button so visitors can close the preloader". The button appears in the top right corner of the loading screen and works with the mouse and the keyboard. The live preview shows it as you tick the box.

= Can I turn off the Maximum Wait Time? =
Yes. Enter 0 in Preloader → Animation → Maximum Wait Time to always wait for the full page load, as in earlier versions. The Delay Time you set still applies after the page has loaded.

= Does a preloader change my page content or affect SEO? =
Advanced Preloader only adds an overlay on top of your page. It does not hide, replace or change your content in the page source. Because visitors wait behind it, keep the Delay Time at 0 and the Maximum Wait Time short, and show it only where it helps, for example on the homepage only.

= Can I use a loader animation instead of an image? =
Yes. Set Preloader Type to "Loader Animation" (or "Loader Animation + Text") and pick one of the six built-in loaders. Its color and size are in the Design tab.

= Can I show the preloader only on some pages? =
Yes. In the Display Rules tab, choose Homepage only, Only on selected pages, or Every page except selected pages, and tick the pages.

= Can visitors see it only once? =
Yes. In Display Rules → How Often, choose "Once per visit" or "First visit only". This is remembered in the visitor's browser, so it keeps working with page caching.

= Can I use my own image for the preloader? =
Yes! The plugin includes a media uploader where you can upload and use your custom preloader image.

= Is this plugin mobile-friendly? =
Absolutely! The preloader is fully responsive and works perfectly on all devices.

= Can I add HTML content in the text area? =
Yes, the text field supports basic HTML tags for formatting your preloader text.

= How do I change the animation speed? =
In the Animation tab, set Animation Speed (how long the fade-out takes) and Delay Time (how long to wait after the page loads). Both accept values like 1s, 0.5s or 500ms.

= Can I use different text each time the preloader appears? =
Yes! Enable the "Random Line" display mode to show a different line from your text content each time.

== Screenshots ==

1. General Settings Screen
2. Design Customization Options
3. Animation Settings
4. Live Preview in Admin Panel

== Changelog ==

= 1.5.0 =
* New: Maximum Wait Time (Preloader → Animation). The preloader no longer stays on screen forever when a resource on the page never finishes loading. Default 10 seconds; enter 0 for the old behavior.
* New: CSS fallback that hides the preloader even when JavaScript is blocked, delayed by an optimization plugin or broken.
* New: optional Skip button so visitors can close the loading screen. It also counts as seen for the "once per visit" and "first visit only" rules. Shown in the live preview.
* Fix: the preloader now also hides when the script runs after the page has already finished loading (delayed or deferred JavaScript).

= 1.4.2 =
* Tested with WordPress 7.2 and current PHP versions.
* Tweak: clearer plugin name, tags and description on WordPress.org.

= 1.4.1 =
* New: optional newsletter sign-up from the plugin author on the Preloader settings screen. Nothing is sent unless you click Subscribe, and closing the card hides it for 30 days.
* New: optional one-question survey when you deactivate the plugin, to help improve it. Skip & deactivate sends nothing.
* Docs: new External services section in the readme describing both.

= 1.4.0 =
* New: Six built-in CSS loaders (Spinner, Dual Ring, Bouncing Dots, Bars, Pulse, Progress Bar) with a visual picker, color and size
* New: Display Rules tab: homepage only, selected pages, excluded pages, once per visit, first visit only, hide for logged-in users
* Improved: The preloader now appears right after the page starts loading (wp_body_open) and sits above other overlays
* Improved: Live preview shows loaders and no longer covers the settings form
* Improved: Screen readers announce the loading state
* Tested with WordPress 7.1
* Fixed PHP warnings when the preloader is enabled before the type and layout settings are saved
* Fixed the Animation Speed setting, which was saved but never applied to the fade-out
* Delay Time and Animation Speed now accept values like 1s, 0.5s or 500ms

= 1.3.2 =
* Added WordPress 6.8.1 support

= 1.3.1 =
* Fixed Security bugs

= 1.3 =
* Improved UX

= 1.2 =
* Added random text line display mode
* Improved responsive preview system
* Enhanced admin interface
* Fixed tab navigation issues
* Added more layout options

= 1.1 =
* Improved media uploader integration
* Fixed color picker implementation
* Enhanced mobile responsiveness

= 1.0 =
* Initial release of Advanced Preloader

== Upgrade Notice ==

= 1.5.0 =
The preloader now hides after 10 seconds at most, even if the page is still loading, so it can no longer get stuck. Set Maximum Wait Time to 0 in the Animation tab to keep the old behavior. Adds an optional Skip button.

= 1.4.1 =
Adds an optional author newsletter sign-up and an optional deactivation survey. No changes to your preloader or its settings.

= 1.4.0 =
Adds six built-in CSS loaders and display rules (choose pages, once per visit, hide for logged-in users). Your existing settings are kept.

= 1.2 =
This version includes new random text display mode and improved preview system. Update recommended for all users.

== Contributing ==

We welcome contributions from the WordPress community! If you'd like to contribute to this plugin, please visit our GitHub repository:

[Advanced Preloader on GitHub](https://github.com/sanjuacodez/advanced-preloader)

1. Fork the repository
2. Create a feature branch
3. Make your improvements
4. Submit a pull request

Please follow WordPress coding standards and include documentation for any new features.

== Support ==

For support, feature requests, or bug reports, please:
* Visit our [GitHub repository](https://github.com/sanjuacodez/advanced-preloader)
* Open an issue on GitHub
* Contact us through our website

Let's make WordPress better together!

== License ==

This plugin is licensed under the GPLv2 or later. This means you're free to use, modify, and distribute this software as long as you preserve the GPL license terms.

Source code available on GitHub: [https://github.com/sanjuacodez/advanced-preloader](https://github.com/sanjuacodez/advanced-preloader)
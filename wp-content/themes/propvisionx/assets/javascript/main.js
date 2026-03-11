// Add event listener for content loaded
document.addEventListener('DOMContentLoaded', () => {

  // group 1 – together
  document.querySelectorAll('header .logo, .wpml-language-switcher-block, .hero-title')
    .forEach(el => el.classList.add('show'));

  // group 2 – stagger
  document.querySelectorAll('nav .wp-block-navigation-item__content')
    .forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('show');
      }, i * 200);
    });

});
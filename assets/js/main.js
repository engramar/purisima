/**
* Based on the Folio template v4.0.1 by BootstrapMade.com
* https://bootstrapmade.com/folio-bootstrap-portfolio-template/
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Header style and back-to-top button once the page is scrolled
   */
  const header = document.querySelector('#header')
  const backtotop = document.querySelector('.back-to-top')
  const onScroll = () => {
    const scrolled = window.scrollY > 100
    if (header) header.classList.toggle('header-scrolled', scrolled)
    if (backtotop) backtotop.classList.toggle('active', scrolled)
  }
  window.addEventListener('load', onScroll)
  document.addEventListener('scroll', onScroll)

  /**
   * Smooth scroll for in-page links (skipped for reduced-motion visitors)
   */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href')
      const target = id === '#' ? document.body : document.querySelector(id)
      if (!target) return
      e.preventDefault()
      window.scrollTo({ top: target.offsetTop, behavior: reduceMotion ? 'auto' : 'smooth' })
    })
  })

  /**
   * Hero type effect
   */
  const typed = document.querySelector('.typed')
  if (typed) {
    const strings = typed.getAttribute('data-typed-items').split(',').map(s => s.trim())
    if (reduceMotion || typeof Typed === 'undefined') {
      typed.textContent = strings[0]
    } else {
      new Typed('.typed', {
        strings: strings,
        loop: true,
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000
      })
    }
  }

})()

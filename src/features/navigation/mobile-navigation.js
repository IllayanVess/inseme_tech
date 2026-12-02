export function initializeMobileNavigation() {
  const menuButton = document.querySelector('.menu-toggle')
  const siteNav = document.querySelector('#site-nav')
  if (!menuButton || !siteNav) return

  const labels = document.documentElement.lang === 'en'
    ? { expand: 'Expand navigation', collapse: 'Collapse navigation' }
    : { expand: 'Développer la navigation', collapse: 'Réduire la navigation' }

  const setExpanded = (expanded, { restoreFocus = false } = {}) => {
    menuButton.setAttribute('aria-expanded', String(expanded))
    menuButton.setAttribute('aria-label', expanded ? labels.collapse : labels.expand)
    siteNav.classList.toggle('is-collapsed', !expanded)
    if (restoreFocus) menuButton.focus()
  }

  setExpanded(menuButton.getAttribute('aria-expanded') === 'true')

  menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true'
    setExpanded(!isExpanded)
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setExpanded(false, { restoreFocus: true })
    }
  })
}

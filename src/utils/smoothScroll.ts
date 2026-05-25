const NAV_OFFSET = 88

export function scrollToSection(selector: string) {
  const target = document.querySelector(selector)
  if (!target) return

  const top =
    target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET

  window.scrollTo({ top, behavior: 'smooth' })
}

export function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>(
      'a[href^="#"]',
    )
    if (!link) return

    const href = link.getAttribute('href')
    if (!href || href === '#') return

    const target = document.querySelector(href)
    if (!target) return

    e.preventDefault()
    scrollToSection(href)
  })
}

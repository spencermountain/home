// links marked `data-screen-link` are only links on screen: their href is taken off while printing,
// so the pdf isn't covered in click targets (a pdf has no hover state to show what's a link)
export const usePrintLinks = () =>
  onMounted(() => {
    const links = () => document.querySelectorAll('[data-screen-link]')
    const off = () => links().forEach((a) => a.href && ((a.dataset.href = a.getAttribute('href')), a.removeAttribute('href')))
    const on = () => links().forEach((a) => a.dataset.href && a.setAttribute('href', a.dataset.href))
    // ctrl+p
    addEventListener('beforeprint', off)
    addEventListener('afterprint', on)
    // `pnpm pdf` loads the page already in print mode
    if (matchMedia('print').matches) off()
  })

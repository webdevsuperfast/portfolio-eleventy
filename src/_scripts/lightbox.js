import VenoBox from 'venobox/src/venobox.esm'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const transitionSpeed = () => (reducedMotion.matches ? 0 : 200)

const lightbox = new VenoBox({
  selector: '.portfolio-link',
  spinner: 'bounce',
  autoplay: false,
  infinigall: true,
  transitionSpeed: transitionSpeed(),
})

reducedMotion.addEventListener('change', () => {
  lightbox.settings.transitionSpeed = transitionSpeed()
})

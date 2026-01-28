document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault()
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' })
  })
})

const toggle = document.getElementById('themeToggle')
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark')
  toggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙'
})

const images = document.querySelectorAll('.gallery-img')
const lightbox = document.getElementById('lightbox')
const lightboxImg = document.getElementById('lightbox-img')

images.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex'
    lightboxImg.src = img.src
  })
})

lightbox.addEventListener('click', () => {
  lightbox.style.display = 'none'
})

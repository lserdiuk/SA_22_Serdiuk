const burgerBtn = document.querySelector('.burger-menu')
const burgerImg = document.querySelector('.burger-menu-img')
const nav = document.querySelector('.header__navigation')
const ctaBtn = document.querySelector('.header-button')
const header = document.querySelector('.header__inner')
const logo = document.querySelector('.header__logo-link')

const menu = document.createElement('div')
menu.classList.add('menu')

function openMenu() {
  document.body.appendChild(menu)          
  menu.appendChild(ctaBtn)                 
  menu.appendChild(nav)                    
  document.body.style.overflow = 'hidden'  
  burgerImg.src = 'images/burger-menu-close.svg'
}

function closeMenu() {
  header.insertBefore(nav, logo)
  header.insertBefore(ctaBtn, burgerBtn)

  menu.remove()
  document.body.style.overflow = 'auto'
  burgerImg.src = 'images/burger-menu.svg'
}

burgerBtn.addEventListener('click', () => {
  const isOpen = document.body.contains(menu)
  if (isOpen) {
    closeMenu()
  } else {
    openMenu()
  }
})

menu.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]')
  if (!link) return

  e.preventDefault()
  const target = document.querySelector(link.getAttribute('href'))

  closeMenu() 
  target && target.scrollIntoView({ behavior: 'smooth', block: 'start' })
})



gsap.registerPlugin(ScrollToPlugin);

const header = document.querySelector('.head')
const nav = document.querySelector('.nav')
const hamb = document.querySelector('.menu')
const links = document.querySelectorAll('.link')

// MENU HAMBURGUER

hamb.addEventListener('click', () => {
    hamb.classList.toggle('ativo')
    nav.classList.toggle('ativo')
    document.body.classList.toggle('menu-aberto')
})

links.forEach((link) => {
    link.addEventListener('click', () => {
        hamb.classList.remove('ativo')
        nav.classList.remove('ativo')
        document.body.classList.remove('menu-aberto')
    })
})

document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !hamb.contains(e.target)) {
        hamb.classList.remove('ativo')
        nav.classList.remove('ativo')
        document.body.classList.remove('menu-aberto')
    }
})

// HEADER SCROLLING

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('ativo')
    } else {
        header.classList.remove('ativo')
    }
})

// SMOOTH SCROLL

document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault()

        const destino = link.getAttribute('href')

        gsap.to(window, {
            duration: 1,
            scrollTo: destino,
            ease: 'power2.inOut'
        })
    })
})
function toggleMenu() {
    let navul = document.querySelector('nav>ul')
    let bkdp = document.querySelector('div#backdrop')
    
    navul.classList.toggle('open')
    bkdp.classList.toggle('open')
}

function closeMenu() {
  let navul = document.querySelector('nav>ul')
  let backdrop = document.getElementById('backdrop')

  navul.classList.remove('open')
  backdrop.classList.remove('open')
}

let nlink = document.querySelectorAll('nav a')
for(let i = 0; i < nlink.length;  i++) {
    nlink[i].addEventListener('click', closeMenu)
}
function openMenu() {
    let navul = document.querySelector('nav>ul')
    let bkdp = document.querySelector('div#backdrop')
    let ham = document.querySelector('span#hamburguer')
    let hamopen = document.querySelector('span#hamopen')
    
    navul.classList.add('open')
    bkdp.classList.add('open')
    ham.classList.add('open')
    hamopen.classList.remove('closed')

}

function closeMenu() {
  let navul = document.querySelector('nav>ul')
  let bkdp = document.querySelector('div#backdrop')
  let ham = document.querySelector('span#hamburguer')
  let hamopen = document.querySelector('span#hamopen')

  navul.classList.remove('open')
  bkdp.classList.remove('open')
  ham.classList.remove('open')
  hamopen.classList.add('closed')
  
}

let nlink = document.querySelectorAll('nav a')
for(let i = 0; i < nlink.length;  i++) {
    nlink[i].addEventListener('click', closeMenu)
}
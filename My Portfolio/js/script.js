let hamburger = document.querySelector ('#hamburger');
let dropdownBox = document.querySelector('#dropdownMenu');
let xIcon = document.querySelector('#xIcon');

let allAnchorTags = document.querySelectorAll('#nav-mobile li a');
if(hamburger){
    hamburger.addEventListener('click', function(){
        dropdownBox.style.display = 'flex';
        dropdownBox.classList.add('animate__bounceInDown');
    })
}
if(xIcon){
    xIcon.addEventListener('click', function(){
        dropdownBox.style.display = 'none';
        dropdownBox.classList.remove('animate__bounceInDown');
    })
}
if(allAnchorTags){
    allAnchorTags.forEach(allAnchorTags => {
        allAnchorTags.addEventListener('click', function(){
            dropdownBox.style.display = 'none';
        })
    });
};
let header = document.querySelectorAll ('header');
header.addEventListener('scroll', function(){
    if(scrollY > 93){
        header.style.width = '80%'
        header.classList.add('animate__fadeInDown')
    }
})
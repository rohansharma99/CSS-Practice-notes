var menuBtn = document.querySelector('.menu-btn');
var menuList = document.querySelector('.menulist');

menuBtn.addEventListener('click', function() {
    menuList.classList.toggle('active');
});
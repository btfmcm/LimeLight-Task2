

var hero2move = 100;


window.addEventListener('scroll', function () {

    let value = window.scrollY;   

    text.style.top = 50 + value * -0.2 + '%';
    cloud.style.left = value * 2 + 'px';

    bird1.style.top = value * 0.1 + 'px';
    bird1.style.left = value * 1 + 'px';

    bird2.style.top = value * -0.1 + 'px';
    bird2.style.left = value * -2 + 'px';

    explore.style.marginTop = value * 1.5 + 'px';

    rocks.style.top = value * -0.14 + 'px';

    forest.style.top = value * 0.4 + 'px';
    sky.style.top = value * 0.25 + 'px';
    mountains.style.top = value * 0.25 + 'px';

    header.style.top = value * 0.7 + 'px';
    sun.style.top = value * 1 + 'px';

    if (value < 380) {
        splash.style.top = 20 + value * -0.3 + 'px';
    }

    hero1.style.right = (value - 100) * 1 + 'px';
    hero2.style.left = (value - hero2move) * 1 + 'px';
})



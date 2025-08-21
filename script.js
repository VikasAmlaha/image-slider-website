 var images = [
    'https://miro.medium.com/v2/resize:fit:2000/format:webp/1*RMWpX0Om2UwbIEqS7ALDnQ.jpeg', 
    'http://www.sololearn.com/uploads/slider/2.jpghttps://miro.medium.com/v2/resize:fit:1400/format:webp/1*kcHv8-m8zPR37b07IkDcXw.jpeg', 
    'https://miro.medium.com/v2/resize:fit:2000/format:webp/1*_56Ro6LtO6x-8Q9g7Yu7hA.jpeg'
];
var num = 0;
function next() {
    var slider = document.getElementById('slider');
    num++;
    if(num >= images.length) {
        num = 0;
    }
    slider.src = images[num];
}
function prev() {
    var slider = document.getElementById('slider');
    num--;
    if(num < 0) {
        num = images.length-1;
    }
    slider.src = images[num];
}

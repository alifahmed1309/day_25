let card = Array.from(document.querySelectorAll('.card img'));
let previewBody = document.querySelector('.preview_image');
let cross = document.querySelector('.cross');
let previewImage = document.querySelector('.preview_image img');
let leftArrow = document.querySelector('.left_arrow');
let rightArrow = document.querySelector('.right_arrow');

card.map((item, index) => {

    item.addEventListener('click', function () {
        previewBody.classList.add('preview_active');
        previewImage.src = card[index].src;

        let currentIndex = index;

        rightArrow.addEventListener('click', function () {
            currentIndex++;
            if (currentIndex == card.length) {
                currentIndex = 0;
            }
            previewImage.src = card[currentIndex].src;
        });

        leftArrow.addEventListener('click', function () {
            currentIndex--;
            if (currentIndex < 0) {
                currentIndex = card.length - 1;
            }
            previewImage.src = card[currentIndex].src;
        });



    });
});


cross.addEventListener('click', function () {
    previewBody.classList.remove('preview_active');

})
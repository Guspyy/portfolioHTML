$(function () {

    $('a[href^="#"]').on('click', function (event) {

        event.preventDefault();

        const target = $(this.hash);

        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top
            }, 800);
        }
    });
});
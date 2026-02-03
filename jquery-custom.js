$(document).ready(function () {

    $(window).on("scroll", function () {
        $("header").toggleClass("header-scroll", $(this).scrollTop() > 50);
    });

    $("a[href^='#']").on("click", function (e) {
        e.preventDefault();
        const target = $($(this).attr("href"));
        if (target.length) {
            $("html, body").animate({
                scrollTop: target.offset().top - 70
            }, 700);
        }
    });

    $(".product-card").hover(
        function () {
            $(this).css("transform", "translateY(-10px)");
        },
        function () {
            $(this).css("transform", "translateY(0)");
        }
    );

    $(".product-card button").on("click", function () {
        const btn = $(this);
        btn.text("Added ✔")
           .css("background", "#2ecc71");

        setTimeout(() => {
            btn.text("Add to Cart")
               .css("background", "#6a11cb");
        }, 900);
    });

    $(".hero, .featured, .cart-details, .product-details")
        .hide()
        .fadeIn(900);

});

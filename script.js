$(document).ready(function () {

    /* =========================
       Header animation on scroll
    ========================= */
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 50) {
            $("header").css({
                "height": "60px",
                "box-shadow": "0 8px 20px rgba(0,0,0,0.3)"
            }).addClass("header-scroll");
        } else {
            $("header").css({
                "height": "70px",
                "box-shadow": "none"
            }).removeClass("header-scroll");
        }
    });

    /* =========================
       Smooth scroll for anchor links
    ========================= */
    $("a[href^='#']").on("click", function (e) {
        e.preventDefault();
        const target = $($(this).attr("href"));
        if (target.length) {
            $("html, body").animate({
                scrollTop: target.offset().top - 60
            }, 700);
        }
    });

    /* =========================
       Product card hover animation
    ========================= */
    $(".product-card").hover(
        function () {
            $(this).stop().animate({ marginTop: "-10px" }, 200);
        },
        function () {
            $(this).stop().animate({ marginTop: "0" }, 200);
        }
    );

    /* =========================
       Add to cart button animation
    ========================= */
    $(".product-card button").on("click", function () {
        $(this)
            .text("Added ✔")
            .css("background", "#2ecc71")
            .delay(800)
            .queue(function (next) {
                $(this)
                    .text("Add to Cart")
                    .css("background", "linear-gradient(90deg, #957339, #523708)");
                next();
            });
    });

    /* =========================
       Fade-in sections on page load
    ========================= */
    $(".hero, .featured, .why-us, .testimonials, .contact, .cart-section").css("display", "none");
    $(".hero").fadeIn(800);
    $(".featured, .why-us, .testimonials, .contact, .cart-section").delay(300).fadeIn(900);

    /* =========================
       CART FUNCTIONALITY
       (Quantity, Subtotal, Total, Remove)
    ========================= */

    function updateTotal() {
        let total = 0;
        $("#cart-items tr").each(function() {
            const subtotal = parseFloat($(this).find("td:nth-child(4)").text().replace('$',''));
            total += subtotal;
        });
        $(".cart-total p").text("Total: $" + total);
    }

    // Update subtotal on quantity change
    $(".qty").on("input", function() {
        const row = $(this).closest("tr");
        const price = parseFloat(row.find("td:nth-child(2)").text().replace('$',''));
        let qty = parseInt($(this).val());
        if (qty < 1) qty = 1;
        $(this).val(qty);
        const subtotal = price * qty;
        row.find("td:nth-child(4)").text("$" + subtotal);
        updateTotal();
    });

    // Remove item from cart
    $(".remove-item").click(function() {
        $(this).closest("tr").fadeOut(300, function() {
            $(this).remove();
            updateTotal();
        });
    });

    // Checkout button
    $("#checkout").click(function() {
        alert("Thank you for your purchase!");
    });

});
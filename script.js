$(document).ready(function()
{
    // NAV
    $("#home").show();
    $("#indexHome").on("click", function()
    {
        $("section").hide();
        $("#home").fadeIn(300);
        $("html, body").animate({ scrollTop: $("section").offset().top }, 500);
    });

    $("#indexMenu").on("click", function()
    {
        $("section").hide();
        $("#menu").fadeIn(300);
        $("html, body").animate({ scrollTop: $("#menu").offset().top }, 500);
    });

    $("#indexAddMovie").on("click", function()
    {
        $("section").hide();
        $("#addMovie").fadeIn(300);
        $("html, body").animate({ scrollTop: $("#addMovie").offset().top }, 500);
    });

    $("#indexSearch").on("click", function()
    {
        $("section").hide();
        $("#search").fadeIn(300);
        $("html, body").animate({ scrollTop: $("#search").offset().top }, 500);
    });

    $("#indexList").on("click", function()
    {
        $("section").hide();
        $("#list").fadeIn(300);
        $("html, body").animate({ scrollTop: $("#list").offset().top }, 500);
    });

    // ENLACE POSTERS
    $("#posterInfo").on("click", function()
    {
        $("section").hide();
        $("#addMovie").fadeIn(300);
        $("html, body").animate({ scrollTop: $("#exPoster").offset().top }, 500);
    });

    // ENLACE CONTACTO
    $("#contactInfo").on("click", function()
    {
        $("section").hide();
        $("#contact").fadeIn(300);
        $("html, body").animate({ scrollTop: $("#contact").offset().top }, 500);
    });

    // ARRIBA
    $("#scrollUp").on("click", function () 
    {
        $("html, body").animate({ scrollTop: 0 }, 500);
    });

});

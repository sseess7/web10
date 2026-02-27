$(function(){
    $("#menu>li").mouseover(function(){
        $(this).children(".sub-menu").stop().slideDown();
    })
    $("#menu>li").mouseleave(function(){
        $(this).children(".sub-menu").stop().slideUp();
    })
})
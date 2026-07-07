function fadeAnime(){

    $('.fadeLeftTrigger').each(function(){
        var elemPos = $ (this).offset().top;
        var scroll = $(window).scrollTop();
        var windowHeight =$(window).height();
        var triggerPoint = $(window).height() * 0.8; // 画面の高さの30%
        if(scroll + triggerPoint >= elemPos){
            $(this).addClass('fadeLeft');
        }else{
            $(this).removeClass('fadeLeft');
        }

    });

    $('.faderightTrigger').each(function(){
        var elemPos = $ (this).offset().top;
        var scroll = $(window).scrollTop();
        var windowHeight =$(window).height();
        var triggerPoint = $(window).height() * 0.8; // 画面の高さの30%
        if(scroll + triggerPoint >= elemPos){
            $(this).addClass('faderight');
        }else{
            $(this).removeClass('faderight');
        }

    });



    $('.fadeOnlyTrigger').each(function(){
        var elemPos = $ (this).offset().top;
        var scroll = $(window).scrollTop();
        var windowHeight =$(window).height();
        var triggerPoint = $(window).height() * 0.8; // 画面の高さの30%
        if(scroll + triggerPoint >= elemPos){
            $(this).addClass('fadeOnly');
        }else{
            $(this).removeClass('fadeOnly');
        }

    });



    $('.fadeTopTrigger').each(function(){
        var elemPos = $ (this).offset().top;
        var scroll = $(window).scrollTop();
        var windowHeight =$(window).height();
        var triggerPoint = $(window).height() * 0.8; // 画面の高さの30%
        if(scroll + triggerPoint >= elemPos){
            $(this).addClass('fadeTop');
        }else{
            $(this).removeClass('fadeTop');
        }

    });
}

$(window).scroll(function(){
    fadeAnime();
   
});
$(window).on('load',function(){
    fadeAnime();

});


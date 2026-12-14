$(function(){
	var $win = $(window);
	var $header = $('#header');
	var $gnb = $('.gnb');
	var $btnMenu = $('.btn-menu');
	var $menuLinks = $gnb.find('a');

	/* ===== 앵커 이동 (고정 헤더 높이만큼 보정) ===== */
	$('a[href^="#"]').on('click', function(e){
		var target = $(this).attr('href');
		if(target === '#' || !$(target).length) return;
		e.preventDefault();
		var top = target === '#top' ? 0 : $(target).offset().top - $header.outerHeight() + 1;
		$('html, body').stop().animate({scrollTop: top}, 600);
		closeMenu();
	});

	/* ===== 모바일 메뉴 ===== */
	$btnMenu.on('click', function(){
		if($(this).hasClass('on')) closeMenu();
		else openMenu();
	});
	function openMenu(){
		$btnMenu.addClass('on').attr({'aria-expanded':'true','aria-label':'메뉴 닫기'});
		$gnb.addClass('on');
		$header.addClass('menu-open');
		$('body').css('overflow','hidden');
	}
	function closeMenu(){
		$btnMenu.removeClass('on').attr({'aria-expanded':'false','aria-label':'메뉴 열기'});
		$gnb.removeClass('on');
		$header.removeClass('menu-open');
		$('body').css('overflow','');
	}
	$win.on('resize', function(){
		if($win.width() > 980) closeMenu();
	});

	/* ===== 스크롤: 헤더 배경 / 현재 섹션 메뉴 활성화 ===== */
	function onScroll(){
		var st = $win.scrollTop();
		var offset = $header.outerHeight() + 10;
		$header.toggleClass('scroll', st > 50);

		var current = '';
		$menuLinks.each(function(){
			var id = $(this).attr('href');
			if($(id).length && $(id).offset().top - offset <= st) current = id;
		});
		$menuLinks.removeClass('on');
		if(current) $menuLinks.filter('[href="' + current + '"]').addClass('on');
	}
	$win.on('scroll', onScroll);
	onScroll();

	/* ===== 세정공정 카드: 마우스 올린 카드 강조 ===== */
	$('.step-list li').on('mouseenter focusin', function(){
		$(this).addClass('on').siblings().removeClass('on');
	});
});

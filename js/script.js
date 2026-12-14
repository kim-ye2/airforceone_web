$(function(){
	/* ===== AOS 스크롤 애니메이션 ===== */
	AOS.init({duration:800, easing:'ease-out-cubic', offset:120, once:true});
	$(window).on('load', function(){ AOS.refresh(); });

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

	/* ===== 세정공정 카드: STEP01~05 자동 순환 ===== */
	var $steps = $('.step-list li');
	var stepIdx = 0;
	var stepTimer = null;
	var STEP_DELAY = 2000; // 단계 전환 간격(ms)

	function setStep(n){
		stepIdx = n % $steps.length;
		$steps.removeClass('on').eq(stepIdx).addClass('on');
	}
	function startStep(){
		if(stepTimer) return;
		stepTimer = setInterval(function(){ setStep(stepIdx + 1); }, STEP_DELAY);
	}
	function stopStep(){
		clearInterval(stepTimer);
		stepTimer = null;
	}
	// 섹션이 화면에 보일 때만 돌고, 처음 들어올 때는 STEP01부터 시작
	var stepStarted = false;
	function checkStep(){
		var $sec = $('#process');
		var top = $sec.offset().top, bottom = top + $sec.outerHeight();
		var st = $win.scrollTop(), sb = st + $win.height();
		var inView = sb > top + 200 && st < bottom - 200;
		if(inView){
			if(!stepStarted){ stepStarted = true; setStep(0); }
			startStep();
		}else{
			stopStep();
		}
	}
	$win.on('scroll resize', checkStep);
	checkStep();
});

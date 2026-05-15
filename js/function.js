(function ($) {
    "use strict";
	
	var $window = $(window); 
	var $body = $('body'); 

	/* Preloader Effect */
	$window.on('load', function(){
		$(".preloader").fadeOut(600);
	});

	/* Sticky Header - smooth show on scroll up, hide on scroll down */
	if($('.active-sticky-header').length){
		var lastScrollTop = 0;
		var scrollThreshold = 80;
		var activeThreshold = 600;
		
		$window.on('resize', function(){
			setHeaderHeight();
			activeThreshold = $(window).width() <= 991 ? 80 : 600;
		});

		function setHeaderHeight(){
	 		$("header.main-header").css("height", $('header .header-sticky').outerHeight());
		}	
	
		$(window).on("scroll", function() {
			var fromTop = $(window).scrollTop();
			var scrollDown = fromTop > lastScrollTop;
			setHeaderHeight();
			var headerHeight = $('header .header-sticky').outerHeight();
			
			// Mobile: lower threshold for active (fixed + background)
			if ($(window).width() <= 991) {
				activeThreshold = 80;
			} else {
				activeThreshold = 600;
			}
			
			// Show/hide based on scroll direction - smooth UX
			if (fromTop <= scrollThreshold) {
				$("header .header-sticky").removeClass("hide");
			} else if (scrollDown && fromTop > headerHeight + 50) {
				$("header .header-sticky").addClass("hide");
			} else {
				$("header .header-sticky").removeClass("hide");
			}
			
			$("header .header-sticky").toggleClass("active", (fromTop > activeThreshold));
			$("header .header-sticky").toggleClass("header-scrolled", (fromTop > 50));
			lastScrollTop = fromTop <= 0 ? 0 : fromTop;
		});
		
		setHeaderHeight();
		$(window).trigger("scroll");
	}

	/* Header background on scroll - transparent at top, solid after scroll (applies to .header-scroll-effect) */
	if($('header.main-header.header-scroll-effect').length){
		$(window).on("scroll", function() {
			var fromTop = $(window).scrollTop();
			$("header.main-header.header-scroll-effect .header-sticky").toggleClass("header-scrolled", (fromTop > 50));
		});
		$(window).trigger("scroll");
	}	
	
	/* Slick Menu JS */
	$('#menu').slicknav({
		label : '',
		prependTo : '.responsive-menu'
	});

	if($("a[href='#top']").length){
		$("a[href='#top']").click(function() {
			$("html, body").animate({ scrollTop: 0 }, "slow");
			return false;
		});
	}

	/* Hero Slider Layout JS */
	const hero_slider_layout = new Swiper('.hero-slider-layout .swiper', {
		slidesPerView : 1,
		speed: 1000,
		spaceBetween: 0,
		loop: true,
		autoplay: {
			delay: 4000,
		},
		pagination: {
			el: '.hero-pagination',
			clickable: true,
		},
	});

	/* testimonial Slider JS */
	if ($('.testimonial-slider').length) {
		const testimonial_slider = new Swiper('.testimonial-slider .swiper', {
			slidesPerView : 1,
			speed: 1000,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 5000,
			},
			pagination: {
				el: '.swiper-pagination',
				clickable: true,
			},
			navigation: {
				nextEl: '.testimonial-button-next',
				prevEl: '.testimonial-button-prev',
			},
			breakpoints: {
				768:{
				  	slidesPerView: 1,
				},
				991:{
				  	slidesPerView: 1,
				}
			}
		});
	}

	/* Skill Bar */
	if ($('.skills-progress-bar').length) {
		$('.skills-progress-bar').waypoint(function() {
			$('.skillbar').each(function() {
				$(this).find('.count-bar').animate({
				width:$(this).attr('data-percent')
				},2000);
			});
		},{
			offset: '70%'
		});
	}

	/* Youtube Background Video JS */
	if ($('#herovideo').length) {
		var myPlayer = $("#herovideo").YTPlayer();
	}

	/* Init Counter */
	if ($('.counter').length) {
		$('.counter').counterUp({ delay: 6, time: 3000 });
	}

	/* Image Reveal Animation */
	if ($('.reveal').length) {
        gsap.registerPlugin(ScrollTrigger);
        let revealContainers = document.querySelectorAll(".reveal");
        revealContainers.forEach((container) => {
            let image = container.querySelector("img");
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    toggleActions: "play none none none"
                }
            });
            tl.set(container, {
                autoAlpha: 1
            });
            tl.from(container, 1, {
                xPercent: -100,
                ease: Power2.out
            });
            tl.from(image, 1, {
                xPercent: 100,
                scale: 1,
                delay: -1,
                ease: Power2.out
            });
        });
    }

	/* Parallaxie js */
	var $parallaxie = $('.parallaxie');
	if($parallaxie.length && ($window.width() > 991))
	{
		if ($window.width() > 768) {
			$parallaxie.parallaxie({
				speed: 0.55,
				offset: 0,
			});
		}
	}

	/* Zoom Gallery screenshot */
	$('.gallery-items').magnificPopup({
		delegate: 'a',
		type: 'image',
		closeOnContentClick: false,
		closeBtnInside: false,
		mainClass: 'mfp-with-zoom',
		image: {
			verticalFit: true,
		},
		gallery: {
			enabled: true
		},
		zoom: {
			enabled: true,
			duration: 300, // don't foget to change the duration also in CSS
			opener: function(element) {
			  return element.find('img');
			}
		}
	});

	/* Form API URL - use full URL if API is on different server, or "form-process.php" if same server */
	var FORM_API_URL = "form-process.php";
	var CONTACT_DETAILS_API_URL = "https://api.trackzia.in/api/User/sendContactDetails";

	/* Contact form validation */
	var $contactform = $("#contactForm");
	$contactform.validator({focus: false}).on("submit", function (event) {
		if (!event.isDefaultPrevented()) {
			event.preventDefault();
			if ($contactform.data("contact-api")) {
				submitContactDetailsForm();
			} else {
				submitForm();
			}
		}
	});

	function submitContactDetailsForm() {
		var $btn = $contactform.find('.contact-submit-btn');
		var payload = {
			name: $contactform.find('#fname').val().trim(),
			email: $contactform.find('#email').val().trim(),
			mobile: $contactform.find('#phone').val().trim(),
			service: $contactform.find('#time').val() || $contactform.find('.custom-dropdown-value').text(),
			message: $contactform.find('#message').val().trim() || "No message provided"
		};
		if (payload.service === "Select Service" || !payload.service) {
			showContactToast(false, "Please select a service.");
			return;
		}
		/* Show loader centered on form */
		$btn.prop('disabled', true);
		$('#contactFormLoader').show();
		$('#msgSubmit').addClass('hidden').text('');
		$.ajax({
			type: "POST",
			url: CONTACT_DETAILS_API_URL,
			contentType: "application/json",
			data: JSON.stringify(payload),
			success: function (response) {
				formSuccess(true);
				/* Reset custom service dropdown */
				var $dd = $contactform.find('.custom-dropdown-value');
				if ($dd.length) { $dd.text('Select Service').addClass('empty'); }
				$contactform.find('#time').val('');
			},
			error: function (xhr) {
				var errMsg = "Something went wrong. Please try again.";
				if (xhr.responseJSON && xhr.responseJSON.message) {
					errMsg = xhr.responseJSON.message;
				} else if (xhr.responseText) {
					try {
						var parsed = JSON.parse(xhr.responseText);
						errMsg = parsed.message || errMsg;
					} catch (e) {}
				}
				showContactToast(false, errMsg);
			},
			complete: function () {
				/* Hide loader after success or error */
				resetContactLoader();
			}
		});
	}

	function submitForm(){
		var $btn = $contactform.find('.contact-submit-btn');
		$btn.prop('disabled', true).addClass('loading');
		$btn.find('.btn-text').hide();
		$btn.find('.btn-loader').show();
		/* Ajax call to submit form */
		$.ajax({
			type: "POST",
			url: FORM_API_URL,
			data: $contactform.serialize(),
			success : function(text){
				if (text == "success"){
					formSuccess();
				} else {
					submitMSG(false,text);
				}
				resetContactLoader();
			},
			error : function(){
				submitMSG(false, "Something went wrong. Please try again.");
				resetContactLoader();
			}
		});
	}

	function resetContactLoader(){
		var $btn = $contactform.find('.contact-submit-btn');
		$btn.prop('disabled', false);
		$('#contactFormLoader').hide();
		if ($btn.find('.btn-text').length) $btn.find('.btn-text').show();
		if ($btn.find('.btn-loader').length) $btn.find('.btn-loader').hide();
	}

	function formSuccess(useToast){
		$contactform[0].reset();
		if (useToast && typeof showContactToast === 'function') {
			showContactToast(true, "Message Sent Successfully!");
		} else {
			submitMSG(true, "Message Sent Successfully!");
		}
	}

	function showContactToast(valid, msg){
		var $container = $('#contactToastContainer');
		if (!$container.length) { submitMSG(valid, msg); return; }
		var toastClass = valid ? 'text-bg-success' : 'text-bg-danger';
		var iconClass = valid ? 'fa-circle-check text-white' : 'fa-circle-exclamation text-white';
		var $toast = $('<div class="toast align-items-center ' + toastClass + ' border-0" role="alert"><div class="d-flex"><div class="toast-body d-flex align-items-center"><i class="fa-solid ' + iconClass + ' me-2"></i><span>' + msg + '</span></div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div></div>');
		$container.append($toast);
		var toastEl = $toast[0];
		var toast = typeof bootstrap !== 'undefined' && bootstrap.Toast ? new bootstrap.Toast(toastEl, { autohide: true, delay: 4500 }) : null;
		$(toastEl).on('hidden.bs.toast', function(){ $(this).remove(); });
		if (toast) toast.show();
	}

	function submitMSG(valid, msg){
		if(valid){
			var msgClasses = "h4 text-success";
		} else {
			var msgClasses = "h4 text-danger";
		}
		$("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
	}
	/* Contact form validation end */

	/* Appointment form validation */
	var $appointmentForm = $("#appointmentForm");
	$appointmentForm.validator({focus: false}).on("submit", function (event) {
		if (!event.isDefaultPrevented()) {
			event.preventDefault();
			submitappointmentForm();
		}
	});

	function submitappointmentForm(){
		/* Ajax call to submit form */
		$.ajax({
			type: "POST",
			url: FORM_API_URL,
			data: $appointmentForm.serialize(),
			success : function(text){
				if (text == "success"){
					appointmentformSuccess();
				} else {
					appointmentsubmitMSG(false,text);
				}
			}
		});
	}

	function appointmentformSuccess(){
		$appointmentForm[0].reset();
		appointmentsubmitMSG(true, "Message Sent Successfully!")
	}

	function appointmentsubmitMSG(valid, msg){
		if(valid){
			var msgClasses = "h3 text-success";
		} else {
			var msgClasses = "h3 text-danger";
		}
		$("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
	}
	/* Appointment form validation end */

	/* Product page: 450-character truncation with Read more on mobile */
	if ($('.product-desc-truncate').length) {
		var MOBILE_BREAKPOINT = 767;
		var MAX_CHARS = 220;

		function truncateToChars(text, maxChars) {
			var trimmed = text.trim();
			if (trimmed.length <= maxChars) return { text: trimmed, truncated: false };
			var truncated = trimmed.substring(0, maxChars) + '...';
			return { text: truncated, truncated: true, fullText: trimmed };
		}

		function applyProductDescBehavior() {
			var isMobile = $window.width() <= MOBILE_BREAKPOINT;
			$('.client-author-content').each(function() {
				var $content = $(this);
				var $p = $content.find('.product-desc-truncate');
				var $btn = $content.find('.product-read-more-btn');
				if (!$p.length || !$btn.length) return;

				var fullText = $p.data('fullText') || $p.text().trim();
				$p.data('fullText', fullText);

				if (isMobile) {
					var result = truncateToChars(fullText, MAX_CHARS);
					if (result.truncated) {
						$p.data('truncated', true).text(result.text);
						$btn.show().find('span').text('Read More');
					} else {
						$p.data('truncated', false).text(fullText);
						$btn.hide();
					}
				} else {
					$p.data('truncated', false).text(fullText);
					$btn.hide();
				}
			});
		}

		$(document).on('click', '.product-read-more-btn', function() {
			if ($window.width() > MOBILE_BREAKPOINT) return;
			var $content = $(this).closest('.client-author-content');
			var $p = $content.find('.product-desc-truncate');
			var $btn = $content.find('.product-read-more-btn');
			var fullText = $p.data('fullText');
			var isTruncated = $p.data('truncated');

			if (isTruncated) {
				$p.text(fullText).data('truncated', false);
				$btn.find('span').text('Read Less');
			} else {
				var result = truncateToChars(fullText, MAX_CHARS);
				$p.text(result.text).data('truncated', true);
				$btn.find('span').text('Read More');
			}
		});

		$window.on('resize', applyProductDescBehavior);
		applyProductDescBehavior();
	}

	/* Animated Wow Js */	
	new WOW().init();

	/* Popup Video */
	if ($('.popup-video').length) {
		$('.popup-video').magnificPopup({
			type: 'iframe',
			mainClass: 'mfp-fade',
			removalDelay: 160,
			preloader: false,
			fixedContentPos: true
		});
	}
	
})(jQuery);
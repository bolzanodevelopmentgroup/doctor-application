// Sidebar menu bindings for Angular-rendered navigation.
(function($) {
    if (!$) {
        return;
    }

    var resizeBound = false;

    function setMenuHeight() {
        if (typeof $.fn.slimScroll === 'undefined') {
            return;
        }

        var configs = $.AdminBSB && $.AdminBSB.options ? $.AdminBSB.options.leftSideBar : {};
        var height = $(window).height() -
            (($('.legal').outerHeight() || 0) + ($('.user-info').outerHeight() || 0) + ($('.navbar').innerHeight() || 0));
        var $el = $('.sidebar .list');

        if (!$el.length) {
            return;
        }

        $el.slimScroll({ destroy: true }).height('auto');
        $el.parent().find('.slimScrollBar, .slimScrollRail').remove();
        $el.slimscroll({
            height: height + 'px',
            color: configs.scrollColor || 'rgba(0,0,0,0.5)',
            size: configs.scrollWidth || '4px',
            alwaysVisible: configs.scrollAlwaysVisible || false,
            borderRadius: configs.scrollBorderRadius || '0',
            railBorderRadius: configs.scrollRailBorderRadius || '0'
        });
    }

    function checkStatusForResize(firstTime) {
        var $body = $('body');
        var $openCloseBar = $('.navbar .navbar-header .bars');
        var width = $body.width();

        if (firstTime) {
            $body.find('.content, .sidebar').addClass('no-animate').delay(1000).queue(function() {
                $(this).removeClass('no-animate').dequeue();
            });
        }

        if (width < 1170) {
            $body.addClass('ls-closed');
            $openCloseBar.fadeIn();
        } else {
            $body.removeClass('ls-closed overlay-open');
            $('.overlay').fadeOut();
            $openCloseBar.fadeOut();
        }
    }

    function initializeSidebar() {
        if (!$('#leftsidebar').length) {
            return false;
        }

        $.each($('.menu-toggle.toggled'), function(i, val) {
            $(val).next().show();
        });

        $.each($('.menu .list li.active'), function(i, val) {
            var $activeAnchors = $(val).find('a:eq(0)');
            $activeAnchors.addClass('toggled');
            $activeAnchors.next().show();
        });

        setMenuHeight();
        checkStatusForResize(true);

        if (!resizeBound) {
            resizeBound = true;
            $(window).on('resize.pmsSidebar', function() {
                setMenuHeight();
                checkStatusForResize(false);
            });
        }

        if (window.Waves) {
            Waves.attach('.menu .list a', ['waves-block']);
            Waves.init();
        }

        return true;
    }

    function bindSidebarEvents() {
        var $document = $(document);
        var $body = $('body');

        $document.off('click.pmsSidebarToggle').on('click.pmsSidebarToggle', '.menu-toggle', function(e) {
            e.preventDefault();

            var $this = $(this);
            var $content = $this.next();

            if ($($this.parents('ul')[0]).hasClass('list')) {
                $.each($('.menu-toggle.toggled').not($this).next(), function(i, val) {
                    if ($(val).is(':visible')) {
                        $(val).prev().removeClass('toggled');
                        $(val).slideUp();
                    }
                });
            }

            $this.toggleClass('toggled');
            $content.slideToggle(320);
        });

        $document.off('click.pmsNavbarBars').on('click.pmsNavbarBars', '.bars', function(e) {
            e.preventDefault();

            var $overlay = $('.overlay');
            $body.toggleClass('overlay-open');
            if ($body.hasClass('overlay-open')) {
                $overlay.fadeIn();
            } else {
                $overlay.fadeOut();
            }
        });

        $(window).off('click.pmsSidebarClose').on('click.pmsSidebarClose', function(e) {
            var $target = $(e.target);
            if (e.target.nodeName.toLowerCase() === 'i') {
                $target = $target.parent();
            }

            if (!$target.hasClass('bars') && $body.hasClass('overlay-open') && $target.parents('#leftsidebar').length === 0) {
                if (!$target.hasClass('js-right-sidebar')) {
                    $('.overlay').fadeOut();
                }
                $body.removeClass('overlay-open');
            }
        });
    }

    $(function() {
        bindSidebarEvents();

        if (!initializeSidebar() && window.MutationObserver) {
            var observer = new MutationObserver(function() {
                if (initializeSidebar()) {
                    observer.disconnect();
                }
            });

            observer.observe(document.body, { childList: true, subtree: true });
        }
    });
})(window.jQuery);

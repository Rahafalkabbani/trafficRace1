/* Arshad Muhammed - Modified for Mobile */
$(function() {

    var anim_id;

    //saving dom objects to variables
    var container = $('#container');
    var car = $('#car');
    var car_1 = $('#car_1');
    var car_2 = $('#car_2');
    var car_3 = $('#car_3');
    var line_1 = $('#line_1');
    var line_2 = $('#line_2');
    var line_3 = $('#line_3');
    var restart_div = $('#restart_div');
    var restart_btn = $('#restart');
    var score = $('#score');
    var high_score = localStorage.getItem('high_score');
    $('#high_score').text(high_score || 0);

    //saving some initial setup
    var container_left = parseInt(container.css('left'));
    var container_width = parseInt(container.width());
    var container_height = parseInt(container.height());
    var car_width = parseInt(car.width());
    var car_height = parseInt(car.height());

    //some other declarations
    var game_over = false;
    var score_counter = 1;
    var speed = 2;
    var line_speed = 5;

    var move_right = false;
    var move_left = false;
    var move_up = false;
    var move_down = false;

    // Touch variables
    var touchStartX = 0;
    var touchStartY = 0;
    var touchCurrentX = 0;
    var touchCurrentY = 0;
    var isTouching = false;
    var touchInterval = null;

    /* ------------------------------GAME CODE STARTS HERE------------------------------------------- */

    /* Keyboard controls (للحاسوب) */
    $(document).on('keydown', function(e) {
        if (game_over === false) {
            var key = e.keyCode;
            if (key === 37 && move_left === false) {
                move_left = requestAnimationFrame(left);
            } else if (key === 39 && move_right === false) {
                move_right = requestAnimationFrame(right);
            } else if (key === 38 && move_up === false) {
                move_up = requestAnimationFrame(up);
            } else if (key === 40 && move_down === false) {
                move_down = requestAnimationFrame(down);
            }
        }
    });

    $(document).on('keyup', function(e) {
        if (game_over === false) {
            var key = e.keyCode;
            if (key === 37) {
                cancelAnimationFrame(move_left);
                move_left = false;
            } else if (key === 39) {
                cancelAnimationFrame(move_right);
                move_right = false;
            } else if (key === 38) {
                cancelAnimationFrame(move_up);
                move_up = false;
            } else if (key === 40) {
                cancelAnimationFrame(move_down);
                move_down = false;
            }
        }
    });

    /* ============ TOUCH CONTROLS FOR MOBILE ============ */
    
    // منع التمرير عند اللمس على اللعبة
    container.on('touchstart', function(e) {
        e.preventDefault();
    });

    // بدء اللمس
    container.on('touchstart', function(e) {
        if (game_over) return;
        
        var touch = e.originalEvent.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        touchCurrentX = touch.clientX;
        touchCurrentY = touch.clientY;
        isTouching = true;
        
        // بدء الحركة بناءً على الموقع الأولي
        updateCarPosition(touch.clientX, touch.clientY);
        
        // بدء التحديث المستمر
        if (touchInterval) {
            clearInterval(touchInterval);
        }
        touchInterval = setInterval(function() {
            if (isTouching && !game_over) {
                updateCarPosition(touchCurrentX, touchCurrentY);
            }
        }, 16); // ~60fps
    });

    // تحريك الإصبع
    container.on('touchmove', function(e) {
        e.preventDefault();
        if (game_over || !isTouching) return;
        
        var touch = e.originalEvent.touches[0];
        touchCurrentX = touch.clientX;
        touchCurrentY = touch.clientY;
    });

    // إنهاء اللمس
    container.on('touchend', function(e) {
        e.preventDefault();
        isTouching = false;
        if (touchInterval) {
            clearInterval(touchInterval);
            touchInterval = null;
        }
        // إيقاف الحركات المستمرة
        cancelAnimationFrame(move_left);
        cancelAnimationFrame(move_right);
        cancelAnimationFrame(move_up);
        cancelAnimationFrame(move_down);
        move_left = false;
        move_right = false;
        move_up = false;
        move_down = false;
    });

    container.on('touchcancel', function(e) {
        isTouching = false;
        if (touchInterval) {
            clearInterval(touchInterval);
            touchInterval = null;
        }
        cancelAnimationFrame(move_left);
        cancelAnimationFrame(move_right);
        cancelAnimationFrame(move_up);
        cancelAnimationFrame(move_down);
        move_left = false;
        move_right = false;
        move_up = false;
        move_down = false;
    });

    // دالة تحديث موقع السيارة بناءً على إحداثيات اللمس
    function updateCarPosition(clientX, clientY) {
        if (game_over) return;
        
        var containerOffset = container.offset();
        var containerLeft = containerOffset.left;
        var containerTop = containerOffset.top;
        
        // حساب الموقع النسبي داخل الحاوية
        var relativeX = clientX - containerLeft;
        var relativeY = clientY - containerTop;
        
        // تحديد موقع السيارة مع مراعاة الحدود
        var carLeft = relativeX - (car_width / 2);
        var carTop = relativeY - (car_height / 2);
        
        // التأكد من عدم تجاوز الحدود
        carLeft = Math.max(0, Math.min(carLeft, container_width - car_width));
        carTop = Math.max(0, Math.min(carTop, container_height - car_height));
        
        // تحديث موقع السيارة
        car.css('left', carLeft);
        car.css('top', carTop);
    }

    /* Keyboard functions (محسنة) */
    function left() {
        if (game_over === false && parseInt(car.css('left')) > 0) {
            car.css('left', parseInt(car.css('left')) - 5);
            move_left = requestAnimationFrame(left);
        } else {
            move_left = false;
        }
    }

    function right() {
        if (game_over === false && parseInt(car.css('left')) < container_width - car_width) {
            car.css('left', parseInt(car.css('left')) + 5);
            move_right = requestAnimationFrame(right);
        } else {
            move_right = false;
        }
    }

    function up() {
        if (game_over === false && parseInt(car.css('top')) > 0) {
            car.css('top', parseInt(car.css('top')) - 3);
            move_up = requestAnimationFrame(up);
        } else {
            move_up = false;
        }
    }

    function down() {
        if (game_over === false && parseInt(car.css('top')) < container_height - car_height) {
            car.css('top', parseInt(car.css('top')) + 3);
            move_down = requestAnimationFrame(down);
        } else {
            move_down = false;
        }
    }

    /* Move the cars and lines */
    anim_id = requestAnimationFrame(repeat);

    function repeat() {
        if (collision(car, car_1) || collision(car, car_2) || collision(car, car_3)) {
            stop_the_game();
            return;
        }

        score_counter++;

        if (score_counter % 20 == 0) {
            score.text(parseInt(score.text()) + 1);
        }
        if (score_counter % 500 == 0) {
            speed += 0.5;
            line_speed += 0.5;
            // تحديث سرعة السيارات المعادية
            $('.enemy-car').css('transition', 'none');
        }

        car_down(car_1);
        car_down(car_2);
        car_down(car_3);

        line_down(line_1);
        line_down(line_2);
        line_down(line_3);

        anim_id = requestAnimationFrame(repeat);
    }

    function car_down(car) {
        var car_current_top = parseInt(car.css('top'));
        if (car_current_top > container_height) {
            car_current_top = -200 - Math.random() * 100;
            var car_left = parseInt(Math.random() * (container_width - car_width));
            car.css('left', car_left);
        }
        car.css('top', car_current_top + speed);
    }

    function line_down(line) {
        var line_current_top = parseInt(line.css('top'));
        if (line_current_top > container_height) {
            line_current_top = -300;
        }
        line.css('top', line_current_top + line_speed);
    }

    restart_btn.click(function() {
        location.reload();
    });

    // دعم اللمس لزر إعادة التشغيل
    restart_btn.on('touchstart', function(e) {
        e.preventDefault();
        location.reload();
    });

    function stop_the_game() {
        game_over = true;
        cancelAnimationFrame(anim_id);
        cancelAnimationFrame(move_right);
        cancelAnimationFrame(move_left);
        cancelAnimationFrame(move_up);
        cancelAnimationFrame(move_down);
        if (touchInterval) {
            clearInterval(touchInterval);
            touchInterval = null;
        }
        restart_div.slideDown();
        restart_btn.focus();
        setHighScore();
        
        // إضافة تأثير اهتزاز للسيارة
        car.css('animation', 'shake 0.5s ease');
        setTimeout(function() {
            car.css('animation', '');
        }, 500);
    }

    function setHighScore() {
        var currentScore = parseInt(score.text());
        if (high_score < currentScore) {
            high_score = currentScore;
            localStorage.setItem('high_score', currentScore);
        }
        $('#high_score').text(high_score || 0);
    }

    /* ------------------------------GAME CODE ENDS HERE------------------------------------------- */

    function collision($div1, $div2) {
        var x1 = $div1.offset().left;
        var y1 = $div1.offset().top;
        var h1 = $div1.outerHeight(true);
        var w1 = $div1.outerWidth(true);
        var b1 = y1 + h1;
        var r1 = x1 + w1;
        var x2 = $div2.offset().left;
        var y2 = $div2.offset().top;
        var h2 = $div2.outerHeight(true);
        var w2 = $div2.outerWidth(true);
        var b2 = y2 + h2;
        var r2 = x2 + w2;

        if (b1 < y2 || y1 > b2 || r1 < x2 || x1 > r2) return false;
        return true;
    }

    // إعادة تعيين اللعبة عند تغيير حجم الشاشة
    var resizeTimeout;
    $(window).on('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            container_width = parseInt(container.width());
            container_height = parseInt(container.height());
        }, 200);
    });

});

document.addEventListener('DOMContentLoaded', () => {

    //АНИМАЦИЯ 1: Добавление CSS-класса (Событие: click)
    //Суть: При клике на иконку корзины она подпрыгивает.
    
    const headerButtons = document.querySelectorAll('.buttonheader');
    //Вторая кнопка в хедере — это корзина
    const cartButton = headerButtons[0]; 
    const cartButton2 = headerButtons[1]; 

    if (cartButton) {
        cartButton.addEventListener('click', () => {
            //Добавляем класс с CSS-анимацией
            cartButton.classList.add('bounce-animation');
            
            //Удаляем класс после завершения анимации, чтобы она могла сработать снова
           setTimeout(() => {
               cartButton.classList.remove('bounce-animation');
           }, 300); 
        });
    }
    if (cartButton2) {
        cartButton2.addEventListener('click', () => {
            cartButton2.classList.add('bounce-animation');
            setTimeout(() => {
                cartButton2.classList.remove('bounce-animation');
            }, 300);
        });
    }

 
    //АНИМАЦИЯ 2: Web Animations API (События: mouseenter/mouseleave)
    //Суть: При наведении на карточку товара она плавно увеличивается и получает тень. При отведении курсора — возвращается обратно.
    
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.animate([
                { transform: 'translateY(0) scale(1)', boxShadow: 'none' },
                { transform: 'translateY(-5px) scale(1.02)', boxShadow: '0 10px 20px rgba(0,0,0,0.08)' }
            ], {
                duration: 250,
                fill: 'forwards',
                easing: 'ease-out'
            });
        });

        card.addEventListener('mouseleave', () => {
            card.animate([
                { transform: 'translateY(-5px) scale(1.02)', boxShadow: '0 10px 20px rgba(0,0,0,0.08)' },
                { transform: 'translateY(0) scale(1)', boxShadow: 'none' }
            ], {
                duration: 250,
                fill: 'forwards',
                easing: 'ease-in'
            });
        });
    });


    //АНИМАЦИЯ 3: requestAnimationFrame (Событие: click)
    //Суть: При клике на категорию (слева) имитируется обновление сетки товаров через плавное появление (fade-in).
    
    const categories = document.querySelectorAll('.category-item');
    const productsGrid = document.querySelector('.products-grid');

    categories.forEach(category => {
        category.addEventListener('click', () => {
            let opacity = 0;
            
            //Сбрасываем прозрачность сетки перед началом анимации
            productsGrid.style.opacity = opacity;

            //Функция покадрового обновления прозрачности
            function fadeIn() {
                opacity += 0.01; // Шаг изменения (скорость появления)
                productsGrid.style.opacity = opacity;

                //Если элемент еще не полностью появился, запрашиваем следующий кадр
                if (opacity < 1) {
                    requestAnimationFrame(fadeIn);
                }
            }

            // Запускаем анимацию
            requestAnimationFrame(fadeIn);
        });
    });
});
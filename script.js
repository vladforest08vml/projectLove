function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤';

    // Рандомно обираємо, чи сердечко буде зліва, чи справа
    const isLeft = Math.random() > 0.5;
    
    // Задаємо позицію: 0-20% зліва або 80-100% справа
    let leftPosition;
    if (isLeft) {
        leftPosition = Math.random() * 20;
    } else {
        leftPosition = 80 + (Math.random() * 20);
    }
    
    heart.style.left = leftPosition + 'vw';
    
    // Рандомний розмір сердечка (від 15 до 35 пікселів)
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    
    // Рандомна тривалість польоту (від 4 до 8 секунд)
    heart.style.animationDuration = (Math.random() * 4 + 4) + 's';

    document.getElementById('hearts-container').appendChild(heart);

    // Видаляємо сердечко, коли воно вилітає за межі екрану (через 8 секунд), щоб не навантажувати браузер
    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Створюємо нове сердечко кожні 150 мілісекунд
setInterval(createHeart, 150);

// --- НОВИЙ КОД: Перехід на сторінку спогадів ---
const scrollBtn = document.querySelector('.scroll-btn');

if (scrollBtn) {
    scrollBtn.addEventListener('click', function() {
        // Перекидаємо користувача на новий файл
        window.location.href = 'memoirs.html'; 
    });
}
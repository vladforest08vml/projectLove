// Наша "база даних" спогадів
const memories = [
    {
        image: "tgPhotos/1.png",
        text: "перший раз щось питала у мене "
    },
    {
        image: "tgPhotos/2.png",
        text: "перше повідомлення і перший раз спасла мене"
    },
    {
        image: "tgPhotos/3.png",
        text: "перше твоє голосове мені",
        audio: "media/3.ogg"
    },
    {
        image: "tgPhotos/4.png",
        text: "перший дзвінок тобі і ти налякалась"
    },
    {
        image: "tgPhotos/5.png",
        text: "відписала мені тут я пробував поспілкуватись з тобою і думаю чого не відписуєш а мені просто повідомлення не прийшло а ти мені відписала моя кіііця"
    },
    {
        image: "tgPhotos/6.png",
        text: "тут був перший намьок ти його тоді не зацінила."
    },
    {
        image: "tgPhotos/7.png",
        text: "твій перший кружок мені і моє перше голосове тобі",
        video: "media/7.mp4"
    },
    {
        image: "tgPhotos/8.png",
        text: "це ми перший раз погуляли поза школою і я на тебе тоді подивився інакше це тоді коли ви в стару долину пішли по пріколу💋",
        audio: "media/8.ogg"
    },
    {
        image: "tgPhotos/9.png",
        text: "це ти дбаєш про наш вогник вже тоді це було важливо"
    },
    {
        image: "tgPhotos/10.png",
        text: "це я придумував що тобі написати щоб написати"
    },
    {
        image: "tgPhotos/11.png",
        text: "тут я з козирів пішов"
    },
    {
        image: "tgPhotos/12.png",
        text: "тут кіця перший раз мені жаліється"
    },
    {
        image: "tgPhotos/13.png",
        text: "тут перший раз подумала що я образився"
    },
    {
        image: "tgPhotos/14.png",
        text: "перший раз скинула мені а мені це важливо"
    },
    {
        image: "tgPhotos/15.png",
        text: "перший раз кликав гуляти тебе"
    },
    {
        image: "tgPhotos/16.png",
        text: "трошки морозишся"
    },
    {
        image: "tgPhotos/17.png",
        text: "морозік 1"
    },
    {
        image: "tgPhotos/18.png",
        text: "морозік 2"
    },
    {
        image: "tgPhotos/19.png",
        text: "морозік +маленька перша сварка"
    },
    {
        image: "tgPhotos/20.png",
        text: "тут я газ і вже з розуму сходжу як хочу погуляти з тобою"
    },
    {
        image: "tgPhotos/21.png",
        text: "я добився ми пішли погуляти"
    },
    {
        image: "tgPhotos/22.png",
        text: "і тут всьо почалось переломний момент "
    },
    {
        image: "tgPhotos/23.png",
        text: "їхала в долину і мене покликала"
    },
    {
        image: "tgPhotos/24.png",
        text: "це ти скинула свою фотку сеееекс"
    },
    {
        image: "tgPhotos/25.png",
        text: "ми такі мілашкиии"
    },
    {
        image: "tgPhotos/26.png",
        text: "переломний момент 2 .",
        video: "media/26.mp4"
    },
    {
        image: "tgPhotos/27.png",
        text: "майже майже",
        audio: "media/27.ogg"
    },
    {
        image: "tgPhotos/28.png",
        text: "я тоді був трохи розстроєний серце трохи розбилось ",
        audio: "media/28.ogg"
    },
    {
        image: "tgPhotos/29.png",
        text: "але тут я зрозумів що ти теж трохи налякалась і не спеціально серце мені розбила і зрозумів що я тобі трохи важливий але я всеодно не здався і продовжив писати хоч більшість опустили б руки"
    },
    {
        image: "tgPhotos/30.png",
        text: "перше добраніч"
    },
    {
        image: "tgPhotos/31.png",
        text: "тут ми прийняли важливе рішення"
    },
    {
        image: "tgPhotos/32.png",
        text: "тоді трохи в тільті їхав бо думав що я тобі ваще не цікавий"
    },
    {
        image: "tgPhotos/33.png",
        text: "той самий дзвіночок."
    },
    {
        image: "tgPhotos/34.png",
        text: "і ми гетьман на 2 розпили))"
    },
    {
        image: "tgPhotos/35.png",
        text: "тут у тернопіль поїздочка намічається"
    },
    {
        image: "tgPhotos/36.png",
        text: "перше я тебе люблю"
    },
    {
        image: "tgPhotos/37.png",
        text: "перше твоє я тебе люблю"
    }
];

// Змінна для відстеження поточного фото
let currentIndex = 0;

// Знаходимо елементи на сторінці
const mainPhoto = document.getElementById('main-photo');
const mainText = document.getElementById('main-text');
const mediaContainer = document.getElementById('media-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// Функція для оновлення контенту на сторінці
function updateGallery() {
    const currentMemory = memories[currentIndex];

    // 1. Оновлюємо картинку та текст
    mainPhoto.src = currentMemory.image;
    mainText.innerHTML = currentMemory.text;

    // 2. Очищаємо контейнер з медіа
    mediaContainer.innerHTML = '';

    // 3. Якщо є аудіо, створюємо аудіоплеєр
    if (currentMemory.audio) {
        mediaContainer.innerHTML = `
            <audio controls>
                <source src="${currentMemory.audio}" type="audio/ogg">
                Твій браузер не підтримує аудіо.
            </audio>
        `;
    }

    // 4. Якщо є відео, створюємо відеоплеєр
    if (currentMemory.video) {
        mediaContainer.innerHTML = `
            <video controls>
                <source src="${currentMemory.video}" type="video/mp4">
                Твій браузер не підтримує відео.
            </video>
        `;
    }

    // 5. Робимо стрілочки "неактивними", якщо це перше або останнє фото
    prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
    prevBtn.style.cursor = currentIndex === 0 ? 'default' : 'pointer';
    
    nextBtn.style.opacity = currentIndex === memories.length - 1 ? '0.3' : '1';
    nextBtn.style.cursor = currentIndex === memories.length - 1 ? 'default' : 'pointer';

    // --- НОВЕ: РОЗУМНА ПАУЗА ДЛЯ ФОНОВОЇ МУЗИКИ ---
    const bgMusic = document.getElementById('bg-music');
    const mediaElement = mediaContainer.querySelector('audio, video');

    if (mediaElement && bgMusic) {
        // Ставимо фон на паузу, коли вмикається відео/голосове
        mediaElement.addEventListener('play', () => bgMusic.pause());
        // Вмикаємо фон назад, коли відео/голосове закінчується
        mediaElement.addEventListener('ended', () => bgMusic.play());
        // Вмикаємо фон, якщо вона сама поставила відео/голосове на паузу
        mediaElement.addEventListener('pause', () => bgMusic.play());
    }
}

// Слухаємо клік по стрілці вліво
prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateGallery();
    }
});

// Слухаємо клік по стрілці вправо
nextBtn.addEventListener('click', () => {
    if (currentIndex < memories.length - 1) {
        currentIndex++;
        updateGallery();
    }
});

// Запускаємо відображення першого фото при завантаженні сторінки
updateGallery();

// --- ЗАПУСК ФОНОВОЇ МУЗИКИ ПРИ ПЕРШОМУ КЛІКУ ---
// Коли вона натисне стрілочку (або просто клікне будь-де на екрані), музика почне грати
document.body.addEventListener('click', () => {
    const bgMusic = document.getElementById('bg-music');
    if (bgMusic && bgMusic.paused) {
        // Перемотуємо пісню на 1:08 (68 секунд)
        bgMusic.currentTime = 68;
        bgMusic.play().catch(e => console.log("Браузер чекає на клік"));
    }
}, { once: true });
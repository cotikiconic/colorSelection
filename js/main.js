document.addEventListener('DOMContentLoaded', function() {

    const bottles = document.querySelectorAll('.card-bottle');
    const overlays = document.querySelectorAll('.background-bottle');
    const colorCodes = document.querySelectorAll('.color-code');
    const locks = document.querySelectorAll('.bottle-lock');



    const BOTTLES_COUNT = 5;
    const DEFAULT_COLORS = [
        '#ff6b6b', '#ffd166', '#4cd964', '#4d9eff', '#9b59b6'
    ];



    let colors = [...DEFAULT_COLORS];
    let lockedStates = new Array(BOTTLES_COUNT).fill(false);


    function updateURL() {
        // Сохраняем без #
        const colorsWithoutHash = colors.map(c => c.substring(1));
        window.location.hash = colorsWithoutHash.join('-');
    }

    function initFromURL() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const urlColors = hash.split('-');
            if (urlColors.length === BOTTLES_COUNT) {
                // Добавляем # при загрузке
                const colorsWithHash = urlColors.map(c => '#' + c);
                colors = colorsWithHash;
            }
        }
        updateAllColors();
    }

    function updateAllColors() {
        overlays.forEach((overlay, index) => {
            overlay.style.backgroundColor = colors[index];
        });

        colorCodes.forEach((code, index) => {
            code.textContent = colors[index];
        });
    }

    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    async function copyToClipboard(text, element) {
        try {
            await navigator.clipboard.writeText(text);
            alert('Цвет успешно скопирован');
        } catch (err) {
            alert('Не удалось скопировать');
        }
    }

    bottles.forEach((bottle, index) => {
        bottle.addEventListener('click', function(e) {
            if (e.target.closest('.bottle-lock') || e.target.closest('.color-code')) {
                return;
            }

            if (!lockedStates[index]) {
                const newColor = getRandomColor();
                colors[index] = newColor;
                overlays[index].style.backgroundColor = newColor;
                colorCodes[index].textContent = newColor;
                updateURL();
            }
        });
    });

    locks.forEach((lock, index) => {
        lock.addEventListener('click', function(e) {
            e.stopPropagation();

            lockedStates[index] = !lockedStates[index];

            // Обновляем иконку
            const icon = this.querySelector('i');
            icon.className = lockedStates[index] ? 'fa-solid fa-lock' : 'fa-solid fa-lock-open';

            // Обновляем класс
            this.classList.toggle('locked');
            bottles[index].classList.toggle('locked');
        });
    });


    colorCodes.forEach((code, index) => {
        code.addEventListener('click', function(e) {
            e.stopPropagation();
            copyToClipboard(colors[index], this);
        });
    });


    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space') {
            e.preventDefault();

            let changed = false;

            for (let i = 0; i < BOTTLES_COUNT; i++) {
                if (!lockedStates[i]) {
                    colors[i] = getRandomColor();
                    changed = true;
                }
            }

            if (changed) {
                updateAllColors();
                updateURL();
            }
        }
    });


    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const urlColors = hash.split('-');
            if (urlColors.length === BOTTLES_COUNT) {
                const validColors = urlColors.filter(c => /^#[0-9A-F]{6}$/i.test(c));
                if (validColors.length === BOTTLES_COUNT) {
                    colors = validColors;
                    updateAllColors();
                }
            }
        }
    });


    initFromURL();
});
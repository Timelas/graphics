 document.addEventListener("DOMContentLoaded", function () {
  const burger = document.querySelector(".header__burger");
  const menu = document.querySelector(".header__menu");
  const links = document.querySelectorAll(".header__link");
  const body = document.body;

  // Клик по бургеру
  burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    menu.classList.toggle("active");
    body.classList.toggle("lock");
  });

  // Клик по ссылкам меню
  links.forEach(link => {
    link.addEventListener("click", () => {
      burger.classList.remove("active");
      menu.classList.remove("active");
      body.classList.remove("lock");
    });
  });
});


// -------------------- функция тайминг-------------------
document.addEventListener('DOMContentLoaded', function() {
  // конечная дата
  const deadline = new Date("Mar 5, 2026 14:46:00").getTime();
  // id таймера
  let timerId = null;
  // склонение числительных
  function declensionNum(num, words) {
    return words[(num % 100 > 4 && num % 100 < 20) ? 2 : [2, 0, 1, 1, 1, 2][(num % 10 < 5) ? num % 10 : 5]];
  }
  // вычисляем разницу дат и устанавливаем оставшееся времени в качестве содержимого элементов
  function change() {
    const timer = deadline - new Date();
    if (timer > 0) {
      const diff = deadline - new Date();
      return countdown(diff);
    } else {
      const diff = new Date() - deadline;
      document.getElementById("timer").innerHTML = "Мы женаты";
      return countdown(diff);

    }
  }

  function countdown(diff) {
    const days = diff > 0 ? Math.floor(diff / 1000 / 60 / 60 / 24) : 0;
    const hours = diff > 0 ? Math.floor(diff / 1000 / 60 / 60) % 24 : 0;
    const minutes = diff > 0 ? Math.floor(diff / 1000 / 60) % 60 : 0;
    const seconds = diff > 0 ? Math.floor(diff / 1000) % 60 : 0;
    $days.textContent = days;
    $hours.textContent = hours;
    $minutes.textContent = minutes;
    $seconds.textContent = seconds;
    $daystext.textContent = declensionNum(days, ['день', 'дня', 'дней']);
    $hourstext.textContent = declensionNum(hours, ['час', 'часа', 'часов']);
    $minutestext.textContent = declensionNum(minutes, ['минута', 'минуты', 'минут']);
    $secondstext.textContent = declensionNum(seconds, ['секунда', 'секунды', 'секунд']);
  }

  // получаем элементы, содержащие компоненты даты
  const $daystext = document.querySelector('.timer__text_var_day');
  const $hourstext = document.querySelector('.timer__text_var_hour');
  const $minutestext = document.querySelector('.timer__text_var_min');
  const $secondstext = document.querySelector('.timer__text_var_sec');

  const $days = document.querySelector('.timer__number_var_day');
  const $hours = document.querySelector('.timer__number_var_hour');
  const $minutes = document.querySelector('.timer__number_var_min');
  const $seconds = document.querySelector('.timer__number_var_sec');
  change();
  timerId = setInterval(change, 1000);
});
document.addEventListener("DOMContentLoaded", () => {
  const yesRadio = document.getElementById("formchicken"); // Да
  const noRadio = document.getElementById("formwFish");    // Нет
  const extraQuestions = document.querySelectorAll(".question__check-block, .check-block__title, .check__eat");

  function toggleQuestions() {
    if (noRadio.checked) {
      extraQuestions.forEach(block => block.style.display = "none");
    } else {
      extraQuestions.forEach(block => block.style.display = "");
    }
  }

  yesRadio.addEventListener("change", toggleQuestions);
  noRadio.addEventListener("change", toggleQuestions);

  toggleQuestions(); // запуск при загрузке
});

const form = document.getElementById('questionForm');
const successBlock = document.getElementById('successMessage');
const resetBtn = document.getElementById('resetFormBtn');

form.addEventListener('submit', function(e) {
	e.preventDefault();
	let isValid = true;

	// Очистим все сообщения
	document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

	// Проверка имени
	const nameInput = this.querySelector('input[name="name"]');
	if (!nameInput.value.trim()) {
		nameInput.nextElementSibling.textContent = 'Введите имя и фамилию';
		isValid = false;
	}

	// Проверка radio
	const radios = this.querySelectorAll('input[name="Meat"]');
	if (![...radios].some(r => r.checked)) {
		radios[0].closest('.form__item').querySelector('.error-message').textContent = 'Выберите вариант';
		isValid = false;
	}

	if (isValid) {
		// Скрываем форму и показываем сообщение
		form.querySelector('.form__content').style.display = 'none';
		successBlock.style.display = 'block';
	}
});

// Кнопка "Заполнить для другого гостя"
resetBtn.addEventListener('click', () => {
	form.reset(); // очистить данные формы
	form.querySelector('.form__content').style.display = 'block';
	successBlock.style.display = 'none';
});

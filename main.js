(function () {
  "use strict";

  var tickerPhrases = [
    "Дело помощи утопающим — дело рук самих утопающих!",
    "Шахматы двигают вперёд не только культуру, но и экономику!",
    "Лёд тронулся, господа присяжные заседатели!",
  ];

  // Данные этапов (единый источник)
  var stagesData = [
    {
      num: 1,
      text: "Строительство железнодорожной магистрали Москва-Васюки",
      colorClass: "",
    },
    {
      num: 2,
      text: "Открытие фешенебельной гостиницы «Проходная пешка» и других небоскрёбов",
      colorClass: "",
    },
    {
      num: 3,
      text: "Поднятие сельского хозяйства в радиусе на тысячу километров: производство овощей, фруктов, икры, шоколадных конфет",
      colorClass: "",
    },
    {
      num: 4,
      text: "Строительство дворца для турнира",
      colorClass: "",
    },
    {
      num: 5,
      text: "Размещение гаражей для гостевого автотранспорта",
      colorClass: "",
    },
    {
      num: 6,
      text: "Постройка сверхмощной радиостанции для передачи всему миру сенсационных результатов",
      colorClass: "color",
    },
    {
      num: 7,
      text: "Создание аэропорта «Большие Васюки» с регулярным отправлением почтовых самолётов и дирижаблей во все концы света, включая Лос-Анжелос и Мельбурн",
      colorClass: "color",
    },
  ];

  // Генерация десктопного списка этапов
  function generateDesktopStages() {
    var container = document.querySelector(".stages-list--desktop");
    if (!container) return;

    container.innerHTML = "";
    stagesData.forEach(function (stage) {
      var li = document.createElement("li");
      li.className = "stage-card " + stage.colorClass;
      li.innerHTML = '<span class="stage-card-num">' + stage.num + "</span>" + '<p class="stage-card-text">' + stage.text + "</p>";
      container.appendChild(li);
    });
  }

  // Генерация мобильной карусели этапов
  function generateMobileStagesCarousel() {
    var track = document.querySelector(".carousel--stages .carousel-track");
    if (!track) return;

    // Группировка для мобильной карусели: пары (1-2, 4-5) и одиночные (3,6,7)
    var groups = [
      [0, 1], // этапы 1 и 2
      [2], // этап 3
      [3, 4], // этапы 4 и 5
      [5], // этап 6
      [6], // этап 7
    ];

    // Индексы этапов, которые должны занимать две строки по высоте (этапы 3,5,6)
    var doubleHeightIndices = [2, 5, 6];

    track.innerHTML = "";
    groups.forEach(function (groupIndices, groupIndex) {
      var slide = document.createElement("li");
      slide.className = "stage-slide";
      if (groupIndices.length === 2) {
        slide.classList.add("stage-slide--group");
      }

      groupIndices.forEach(function (dataIndex, cardIndex) {
        var stage = stagesData[dataIndex];
        var article = document.createElement("article");
        article.className = "stage-card " + stage.colorClass;
        // Добавляем класс для двойной высоты, если индекс в списке
        if (doubleHeightIndices.includes(dataIndex)) {
          article.classList.add("stage-card--double-height");
        }
        var numClass = cardIndex === 1 ? "stage-card-num stage-card-num--second" : "stage-card-num";
        article.innerHTML = '<span class="' + numClass + '">' + stage.num + "</span>" + '<p class="stage-card-text">' + stage.text + "</p>";
        slide.appendChild(article);
      });

      track.appendChild(slide);
    });
  }

  // Инициализация этапов
  function initStages() {
    generateDesktopStages();
    generateMobileStagesCarousel();
  }

  function createTickerContent(track) {
    // Очищаем трек (на случай, если там уже есть содержимое)
    track.innerHTML = "";

    tickerPhrases.forEach(function (phrase, index) {
      var phraseSpan = document.createElement("span");
      phraseSpan.textContent = phrase;
      track.appendChild(phraseSpan);

      // Добавляем точку после каждой фразы, кроме последней
      if (index < tickerPhrases.length - 1) {
        var dotSpan = document.createElement("span");
        dotSpan.className = "ticker-dot";
        dotSpan.setAttribute("aria-hidden", "true");
        track.appendChild(dotSpan);
      }
    });
  }

  function initTickers() {
    document.querySelectorAll(".ticker-track").forEach(function (track) {
      // Всегда пересоздаём контент для гарантии свежего состояния
      createTickerContent(track);
    });
  }

  function duplicateTickerContent() {
    document.querySelectorAll(".ticker-track").forEach(function (track) {
      // Клонируем все дочерние элементы трека
      var children = Array.from(track.children);
      // Если детей нет (маловероятно), пропускаем
      if (children.length === 0) return;
      // Дублируем каждый элемент
      children.forEach(function (child) {
        var clone = child.cloneNode(true);
        track.appendChild(clone);
      });
    });
  }

  // Основная функция настройки бегущих строк
  function setupTickers() {
    initTickers();
    duplicateTickerContent();

    // Если пользователь предпочитает уменьшенную анимацию, останавливаем анимацию
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".ticker-track").forEach(function (track) {
        track.style.animation = "none";
      });
    }
  }

  function initCarousel(root) {
    // Если карусель уже инициализирована, обновляем параметры
    if (root._carouselData) {
      var data = root._carouselData;
      var width = window.innerWidth;
      var slidesPerView = 1;
      if (data.isParticipants) {
        if (width >= 1366) {
          slidesPerView = 3;
        } else if (width >= 766) {
          slidesPerView = 2;
        } else {
          slidesPerView = 1;
        }
      }
      var totalGroups = Math.ceil(data.totalCards / slidesPerView);
      data.slidesPerView = slidesPerView;
      data.totalGroups = totalGroups;
      // Обновляем общее количество в счётчике
      data.totalEls.forEach(function (el) {
        el.textContent = String(totalGroups);
      });
      // Корректируем индекс, если он выходит за пределы
      if (data.index >= totalGroups) {
        data.index = totalGroups - 1;
      }
      root._carouselData = data;
      data.update();
      return;
    }

    var track = root.querySelector(".carousel-track");
    var slides = Array.from(root.querySelectorAll(".carousel-slide, .stage-slide, .participant-card"));
    var isParticipants = root.classList.contains("carousel--participants");
    var isStages = root.classList.contains("carousel--stages");
    var container = isParticipants ? document.querySelector(".participants") : root;
    var prevBtns = container.querySelectorAll(".carousel-btn--prev");
    var nextBtns = container.querySelectorAll(".carousel-btn--next");
    var currentEls = container.querySelectorAll("[data-current]");
    var totalEls = container.querySelectorAll("[data-total]");
    // Для обратной совместимости оставляем одиночные переменные (первые элементы)
    var prevBtn = prevBtns.length > 0 ? prevBtns[0] : null;
    var nextBtn = nextBtns.length > 0 ? nextBtns[0] : null;
    var currentEl = currentEls.length > 0 ? currentEls[0] : null;
    var totalEl = totalEls.length > 0 ? totalEls[0] : null;

    if (!track || slides.length === 0) {
      return;
    }

    // Определяем количество видимых слайдов
    var slidesPerView = 1;
    if (isParticipants) {
      var width = window.innerWidth;
      if (width >= 1366) {
        slidesPerView = 3;
      } else if (width >= 766) {
        slidesPerView = 2;
      } else {
        slidesPerView = 1;
      }
    } else {
      // Этапы оставляем 1 слайд
      slidesPerView = 1;
    }
    var totalCards = slides.length;
    var totalGroups = Math.ceil(totalCards / slidesPerView);
    var index = 0; // индекс группы

    // Создаём объект данных карусели
    var data = {
      track: track,
      slides: slides,
      isParticipants: isParticipants,
      isStages: isStages,
      container: container,
      prevBtns: prevBtns,
      nextBtns: nextBtns,
      currentEls: currentEls,
      totalEls: totalEls,
      slidesPerView: slidesPerView,
      totalCards: totalCards,
      totalGroups: totalGroups,
      index: index,
      dots: [],
      dotsContainer: null,
      update: null,
      goToNext: null,
      goToPrev: null,
      direction: 1,
      autoSlideInterval: null,
    };

    if (totalEl) {
      var totalDisplay = totalGroups;
      totalEl.textContent = String(totalDisplay);
    }

    // Создание кружков для карусели этапов
    var dotsContainer = container.querySelector(".carousel-dots");
    var dots = [];
    if (dotsContainer && isStages) {
      dotsContainer.innerHTML = "";
      for (var i = 0; i < totalGroups; i++) {
        var dot = document.createElement("button");
        dot.className = "carousel-dot";
        dot.setAttribute("aria-label", "Перейти к слайду " + (i + 1));
        dot.setAttribute("type", "button");
        dot.addEventListener(
          "click",
          (function (idx) {
            return function () {
              data.index = idx;
              data.update();
            };
          })(i)
        );
        dotsContainer.appendChild(dot);
        dots.push(dot);
      }
      data.dotsContainer = dotsContainer;
      data.dots = dots;
    }

    data.update = function () {
      data.track.style.transform = "translateX(-" + data.index * 100 + "%)";
      // Обновляем все счетчики текущего слайда
      data.currentEls.forEach(function (el) {
        el.textContent = String(data.index + 1);
      });
      // Обновляем все счетчики общего количества (если нужно)
      data.totalEls.forEach(function (el) {
        el.textContent = String(data.totalGroups);
      });
      // Обновление активного кружка
      if (data.dots.length > 0) {
        data.dots.forEach(function (dot, idx) {
          dot.classList.toggle("active", idx === data.index);
        });
      }
      // Обновляем состояние disabled для всех кнопок "назад"
      data.prevBtns.forEach(function (btn) {
        btn.disabled = data.index === 0;
      });
      // Обновляем состояние disabled для всех кнопок "вперед"
      data.nextBtns.forEach(function (btn) {
        btn.disabled = data.index === data.totalGroups - 1;
      });
    };

    data.goToNext = function () {
      if (data.index < data.totalGroups - 1) {
        data.index++;
      }
      data.update();
    };

    data.goToPrev = function () {
      if (data.index > 0) {
        data.index--;
      }
      data.update();
    };

    // Добавляем обработчики для всех кнопок "назад"
    data.prevBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        data.goToPrev();
      });
    });

    // Добавляем обработчики для всех кнопок "вперед"
    data.nextBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        data.goToNext();
      });
    });

    var startX = 0;
    data.track.addEventListener(
      "touchstart",
      function (e) {
        startX = e.touches[0].clientX;
      },
      { passive: true }
    );

    data.track.addEventListener(
      "touchend",
      function (e) {
        var diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) < 40) {
          return;
        }
        if (diff > 0) {
          data.goToNext();
        } else {
          data.goToPrev();
        }
      },
      { passive: true }
    );

    // Определяем, является ли это каруселью этапов (не должна автоскролиться)
    // Функция для автопрокрутки с циклическим поведением
    function autoSlide() {
      if (data.direction === 1) {
        // Двигаемся вперед
        if (data.index < data.totalGroups - 1) {
          data.goToNext();
        } else {
          // Достигли конца - меняем направление
          data.direction = -1;
          data.goToPrev();
        }
      } else {
        // Двигаемся назад
        if (data.index > 0) {
          data.goToPrev();
        } else {
          // Достигли начала - меняем направление
          data.direction = 1;
          data.goToNext();
        }
      }
    }

    // Автопрокрутка каждые 4 секунды (только если не карусель этапов)
    if (!data.isStages) {
      data.autoSlideInterval = setInterval(autoSlide, 4000);
    } else {
    }

    // Остановка автопрокрутки при взаимодействии
    function pauseAutoSlide() {
      if (data.autoSlideInterval) {
        clearInterval(data.autoSlideInterval);
        data.autoSlideInterval = null;
      }
    }

    function resumeAutoSlide() {
      if (!data.isStages && data.autoSlideInterval === null) {
        data.autoSlideInterval = setInterval(autoSlide, 4000);
      }
    }

    if (!data.isStages) {
      root.addEventListener("mouseenter", pauseAutoSlide);
      root.addEventListener("mouseleave", resumeAutoSlide);
      root.addEventListener("touchstart", pauseAutoSlide);
      root.addEventListener("touchend", function () {
        setTimeout(resumeAutoSlide, 4000);
      });

      // Добавляем остановку автопрокрутки при наведении на кнопки и карточки участников
      data.prevBtns.forEach(function (btn) {
        btn.addEventListener("mouseenter", pauseAutoSlide);
        btn.addEventListener("mouseleave", resumeAutoSlide);
      });
      data.nextBtns.forEach(function (btn) {
        btn.addEventListener("mouseenter", pauseAutoSlide);
        btn.addEventListener("mouseleave", resumeAutoSlide);
      });

      // Остановка при наведении на карточки участников
      data.slides.forEach(function (slide) {
        slide.addEventListener("mouseenter", pauseAutoSlide);
        slide.addEventListener("mouseleave", resumeAutoSlide);
      });

      // Остановка при наведении на кнопки "Подробнее" внутри карточек
      var detailButtons = data.container.querySelectorAll(".participant-card-more");
      detailButtons.forEach(function (btn) {
        btn.addEventListener("mouseenter", pauseAutoSlide);
        btn.addEventListener("mouseleave", resumeAutoSlide);
      });
    }

    data.update();
  }

  // Инициализация при загрузке
  setupTickers();
  initStages();
  document.querySelectorAll("[data-carousel]").forEach(initCarousel);

  // Повторная инициализация при изменении размера окна (с debounce)
  var resizeTimeout;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
      setupTickers();
      // Переинициализируем карусели для обновления slidesPerView и счётчика
      document.querySelectorAll("[data-carousel]").forEach(initCarousel);
    }, 250);
  });
})();

import React, { useState, useEffect } from 'react';
import heroImg from './assets/hero.jpg';
import locationImg from './assets/location.jpg';

const App = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const getPlural = (number, titles) => {
    const cases = [2, 0, 1, 1, 1, 2];
    return titles[
      number % 100 > 4 && number % 100 < 20
        ? 2
        : cases[number % 10 < 5 ? number % 10 : 5]
    ];
  };

  useEffect(() => {
    const targetDate = new Date('July 2, 2026 13:00:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const calendarDays = [];
  // July 2026 starts on Wednesday (3)
  for (let i = 0; i < 2; i++) calendarDays.push(null); // Empty spaces for Mon, Tue
  for (let i = 1; i <= 31; i++) calendarDays.push(i);

  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  return (
    <div className="container">
      {/* Hero Section */}
      <section className="section hero-section">
        <div className="hero-img-container">
          <img src={heroImg} alt="Wedding" className="hero-img" />
        </div>
        <h1 className="names">Вадим & Евгения</h1>
        <div className="date-top">02 июля 2026</div>
      </section>

      {/* Welcome Section */}
      <section className="section">
        <h2 className="welcome-text">Дорогие гости!</h2>
        <p className="main-description">
          Мы будем счастливы разделить с&nbsp;вами радость неповторимого для&nbsp;нас дня&nbsp;– дня&nbsp;нашей свадьбы! 
          Приглашаем присоединиться к&nbsp;нашему празднику и&nbsp;украсить его&nbsp;своим присутствием!
        </p>
      </section>

      {/* Calendar Section */}
      <section className="section">
        <div className="calendar-container">
          <div className="calendar-month">Июль 2026</div>
          <div className="calendar-grid">
            {weekDays.map(day => (
              <div key={day} className="calendar-day-name">{day}</div>
            ))}
            {calendarDays.map((day, index) => (
              <div key={index} className={`calendar-day ${day === 2 ? 'heart-date' : ''}`}>
                {day}
              </div>
            ))}
          </div>
        </div>
        <div className="location-card">
          <h2 className="welcome-text" style={{fontSize: '2.5rem'}}>Локация</h2>
          <p className="location-name">Митинский Дворец бракосочетания</p>
          <p className="location-address">Москва, ул.&nbsp;Дубравная, д.&nbsp;48А</p>
          <img src={locationImg} alt="Location" className="location-img" />
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section">
        <h2 className="welcome-text">Программа дня</h2>
        <div className="timeline">
          <div className="timeline-card">
            <span className="timeline-time">13:00</span>
            <span className="timeline-event">Регистрация</span>
            <p className="timeline-desc">Торжественная церемония во&nbsp;Дворце бракосочетания</p>
          </div>
          <div className="timeline-card">
            <span className="timeline-time">14:00</span>
            <span className="timeline-event">Фотосессия</span>
            <p className="timeline-desc">Прогулка и&nbsp;памятные снимки с&nbsp;гостями</p>
          </div>
          <div className="timeline-card">
            <span className="timeline-time">16:00</span>
            <span className="timeline-event">Банкет</span>
            <p className="timeline-desc">Праздничный ужин с&nbsp;грузинской кухней</p>
          </div>
        </div>
      </section>

      {/* Wishes Section */}
      <section className="section">
        <h2 className="wishes-title">Пожелания</h2>
        <div className="wishes-container">
          <div className="wish-card">
            <p className="wish-text">
              Дорогие гости, приносите с&nbsp;собой веселье и&nbsp;радость в&nbsp;душе, а&nbsp;подарки&nbsp;– в&nbsp;конверте.
            </p>
          </div>

          <div className="wish-card">
            <p className="wish-text">
              Просим не&nbsp;обременять себя выбором цветов, ваше присутствие скрасит этот день ярче любых букетов!
            </p>
          </div>

          <div className="wish-card">
            <p className="wish-text">
              Будем благодарны, если Вы&nbsp;воздержитесь от&nbsp;криков "Горько!" на&nbsp;празднике. Для&nbsp;нас поцелуй&nbsp;– знак выражения чувств, он&nbsp;не&nbsp;может быть по&nbsp;заказу.
            </p>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="section">
        <div className="timer-section">
          <span className="ring-icon">💍</span>
          <h2 className="timer-title">Ждем вас<br/>через...</h2>
          <div className="timer">
            <div className="timer-item">
              <div className="timer-circle">
                <span className="timer-value">{timeLeft.days}</span>
                <span className="timer-label">{getPlural(timeLeft.days, ['день', 'дня', 'дней'])}</span>
              </div>
            </div>
            <div className="timer-item">
              <div className="timer-circle">
                <span className="timer-value">{timeLeft.hours}</span>
                <span className="timer-label">{getPlural(timeLeft.hours, ['час', 'часа', 'часов'])}</span>
              </div>
            </div>
            <div className="timer-item">
              <div className="timer-circle">
                <span className="timer-value">{timeLeft.minutes}</span>
                <span className="timer-label">{getPlural(timeLeft.minutes, ['минуту', 'минуты', 'минут'])}</span>
              </div>
            </div>
            <div className="timer-item">
              <div className="timer-circle">
                <span className="timer-value">{timeLeft.seconds}</span>
                <span className="timer-label">{getPlural(timeLeft.seconds, ['секунду', 'секунды', 'секунд'])}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer-text">
        <p className="footer-signature">С любовью, Вадим и Евгения</p>
      </footer>
    </div>
  );
};

export default App;
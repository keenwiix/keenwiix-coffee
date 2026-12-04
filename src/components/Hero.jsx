import { FiArrowRight, FiClock } from 'react-icons/fi' // иконки стрелки и часов

export default function Hero({ onBook }) { // первый экран сайта
  return ( // разметка первого экрана
    <section className="hero" id="top">{/* секция на всю высоту с фоновой картинкой */}
      <div className="wrap hero-content">{/* текст по центральной колонке */}
        <p className="eyebrow">Кофейня keenwiix</p>{/* маленькая надпись над заголовком */}
        <h1>Здесь тепло,<br />даже когда за окном зима</h1>{/* главный заголовок */}
        <p className="lead">Свежеобжаренный кофе, выпечка из утренней печи и мягкий свет, при котором не хочется спешить.</p>{/* поясняющий текст */}
        <div className="hero-actions">{/* две главные кнопки */}
          <a className="btn" href="#menu">Смотреть меню <FiArrowRight /></a>{/* переход к меню */}
          <button className="btn btn-ghost" onClick={onBook}>Забронировать столик</button>{/* открытие брони */}
        </div>{/* конец кнопок */}
        <p className="hours"><FiClock /> Ежедневно с 8:00 до 22:00</p>{/* часы работы */}
      </div>{/* конец колонки */}
    </section> /* конец секции */
  ) // конец разметки
} // конец компонента

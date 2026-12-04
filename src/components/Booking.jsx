import { useState } from 'react' // хранение состояния формы
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react' // модальное окно
import { FiX } from 'react-icons/fi' // иконка крестика

export default function Booking({ open, onClose }) { // окно бронирования столика
  const [done, setDone] = useState(null) // данные проверенной формы или null
  const now = new Date() // текущий момент
  const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10) // сегодняшняя дата по местному времени

  const close = () => { setDone(null); onClose() } // сбрасываем результат и закрываем окно

  const submit = (event) => { // обработка отправки формы
    event.preventDefault() // не даём браузеру перезагрузить страницу
    const data = Object.fromEntries(new FormData(event.currentTarget)) // собираем значения полей в объект
    setDone(data) // показываем экран результата
  } // конец обработчика

  return ( // разметка окна
    <Dialog open={open} onClose={close} className="dialog">{/* само окно */}
      <div className="backdrop" aria-hidden="true" />{/* затемнение фона */}
      <div className="center-pos">{/* центрирование */}
        <DialogPanel className="modal">{/* карточка окна */}
          <button className="icon-btn close" onClick={close} aria-label="Закрыть"><FiX /></button>{/* крестик */}
          <DialogTitle as="h2">{done ? 'Форма заполнена' : 'Бронь столика'}</DialogTitle>{/* заголовок зависит от этапа */}
          {done ? ( // после отправки показываем итог
            <div>{/* блок результата */}
              <p>{done.name}, гостей: {done.guests}, {done.date.split('-').reverse().join('.')} в {done.time}.</p>{/* введённые данные */}
              <p className="note">Это демо: заявка никуда не отправлена и столик не забронирован.</p>{/* честное предупреждение */}
              <button className="btn" onClick={close}>Понятно</button>{/* закрытие */}
            </div> /* конец результата */
          ) : ( // иначе показываем форму
            <form onSubmit={submit}>{/* форма с проверкой полей браузером */}
              <label>Имя<input name="name" required minLength={2} maxLength={40} autoComplete="given-name" /></label>{/* имя гостя */}
              <label>Телефон<input name="phone" type="tel" required pattern="[0-9+\(\) \-]{10,20}" placeholder="+7 900 000-00-00" autoComplete="tel" /></label>{/* телефон с проверкой символов */}
              <div className="row">{/* дата и время в одну строку */}
                <label>Дата<input name="date" type="date" required min={today} /></label>{/* нельзя выбрать прошедший день */}
                <label>Время<input name="time" type="time" required min="08:00" max="21:00" /></label>{/* только часы приёма брони */}
              </div>{/* конец строки */}
              <label>Гостей<select name="guests" defaultValue="2">{[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}</select></label>{/* выбор числа гостей */}
              <button className="btn" type="submit">Проверить заявку</button>{/* отправка формы */}
              <p className="note">Демо-форма: данные никуда не передаются и не сохраняются.</p>{/* пояснение о данных */}
            </form> /* конец формы */
          )}{/* конец выбора этапа */}
        </DialogPanel>{/* конец карточки */}
      </div>{/* конец центрирования */}
    </Dialog> /* конец окна */
  ) // конец разметки
} // конец компонента

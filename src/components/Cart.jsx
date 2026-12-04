import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react' // доступное модальное окно
import { FiMinus, FiPlus, FiX } from 'react-icons/fi' // иконки управления
import { MENU, money } from '../data.js' // товары и формат цены

export default function Cart({ open, onClose, cart, onChange }) { // панель заказа
  const items = MENU.filter((item) => cart[item.id]) // только выбранные товары
  const total = items.reduce((sum, item) => sum + item.price * cart[item.id], 0) // итоговая сумма

  return ( // разметка панели
    <Dialog open={open} onClose={onClose} className="dialog">{/* окно закрывается по Esc и клику вне */}
      <div className="backdrop" aria-hidden="true" />{/* затемнение фона */}
      <div className="drawer-pos">{/* прижимаем панель к правому краю */}
        <DialogPanel className="drawer">{/* сама панель */}
          <button className="icon-btn close" onClick={onClose} aria-label="Закрыть"><FiX /></button>{/* кнопка закрытия */}
          <DialogTitle as="h2">Ваш заказ</DialogTitle>{/* заголовок панели */}
          {items.length === 0 && <p>Пока пусто. Добавьте что-нибудь из меню.</p>} {/* сообщение для пустого заказа */}
          {items.map((item) => ( // строка на каждый товар
            <div className="line" key={item.id}>{/* одна позиция */}
              <div><b>{item.name}</b><small>{money(item.price * cart[item.id])}</small></div>{/* название и стоимость позиции */}
              <div className="stepper">{/* переключатель количества */}
                <button onClick={() => onChange(item.id, -1)} aria-label={`Убрать: ${item.name}`}><FiMinus /></button>{/* уменьшить */}
                <span>{cart[item.id]}</span>{/* текущее количество */}
                <button onClick={() => onChange(item.id, 1)} aria-label={`Добавить: ${item.name}`}><FiPlus /></button>{/* увеличить */}
              </div>{/* конец переключателя */}
            </div> /* конец позиции */
          ))}{/* конец перебора */}
          {items.length > 0 && ( // итог показываем только для непустого заказа
            <div className="total">{/* блок итога */}
              <p>Итого: <b>{money(total)}</b></p>{/* общая сумма */}
              <p className="note">Покажите этот список бариста. Онлайн-оплата и отправка заказа не подключены.</p>{/* честно предупреждаем о границах демо */}
            </div> /* конец итога */
          )}{/* конец условия */}
        </DialogPanel>{/* конец панели */}
      </div>{/* конец позиционирования */}
    </Dialog> /* конец окна */
  ) // конец разметки
} // конец компонента

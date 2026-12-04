import { useState } from 'react' // хранение выбранной картинки
import { Dialog, DialogPanel } from '@headlessui/react' // окно для увеличенного просмотра
import { GALLERY } from '../data.js' // список картинок

export default function Gallery() { // блок «Атмосфера»
  const [active, setActive] = useState(null) // открытая картинка или null

  return ( // разметка блока
    <section className="section wrap" id="gallery">{/* секция галереи */}
      <p className="eyebrow">Атмосфера</p>{/* надпись раздела */}
      <h2>Загляните внутрь</h2>{/* заголовок */}
      <div className="gallery">{/* сетка картинок */}
        {GALLERY.map((photo) => ( // перебираем картинки
          <button className="shot" key={photo.img} onClick={() => setActive(photo)}>{/* картинка-кнопка открывает просмотр */}
            <img src={`./images/${photo.img}.jpg`} alt={photo.title} loading="lazy" />{/* миниатюра */}
            <span>{photo.title}</span>{/* подпись поверх картинки */}
          </button> /* конец кнопки */
        ))}{/* конец перебора */}
      </div>{/* конец сетки */}
      <Dialog open={active !== null} onClose={() => setActive(null)} className="dialog">{/* окно просмотра */}
        <div className="backdrop" aria-hidden="true" />{/* затемнение */}
        <div className="center-pos">{/* центрируем содержимое */}
          <DialogPanel className="lightbox">{/* панель с картинкой */}
            {active && <img src={`./images/${active.img}.jpg`} alt={active.title} />} {/* крупная картинка */}
            <button className="btn btn-small" onClick={() => setActive(null)}>Закрыть</button>{/* кнопка закрытия */}
          </DialogPanel>{/* конец панели */}
        </div>{/* конец центрирования */}
      </Dialog>{/* конец окна */}
    </section> /* конец секции */
  ) // конец разметки
} // конец компонента

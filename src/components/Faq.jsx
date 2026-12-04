import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react' // раскрывающиеся блоки
import { FiChevronDown } from 'react-icons/fi' // стрелка вниз
import { FAQ } from '../data.js' // вопросы и ответы

export default function Faq() { // блок частых вопросов
  return ( // разметка блока
    <section className="section wrap narrow" id="faq">{/* узкая секция для удобного чтения */}
      <p className="eyebrow">Вопросы</p>{/* надпись раздела */}
      <h2>Коротко о важном</h2>{/* заголовок */}
      {FAQ.map(([question, answer]) => ( // перебираем вопросы
        <Disclosure as="div" className="faq" key={question}>{/* один раскрывающийся пункт */}
          <DisclosureButton className="faq-q">{question}<FiChevronDown /></DisclosureButton>{/* кнопка с вопросом */}
          <DisclosurePanel className="faq-a">{answer}</DisclosurePanel>{/* скрытый ответ */}
        </Disclosure> /* конец пункта */
      ))}{/* конец перебора */}
    </section> /* конец секции */
  ) // конец разметки
} // конец компонента

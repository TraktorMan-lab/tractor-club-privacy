import styles from './PrivacyPolicy.module.css'

const EFFECTIVE_DATE = '3 апреля 2026 г.'
const APP_NAME = 'Тракторный Клуб'
const CONTACT_EMAIL = 'privacy@tractorclub.app'
const DEVELOPER_NAME = 'Тракторный Клуб'

interface Section {
  id: string
  title: string
  content: React.ReactNode
}

const sections: Section[] = [
  {
    id: 'intro',
    title: '1. Введение',
    content: (
      <>
        <p>
          Добро пожаловать в приложение <strong>{APP_NAME}</strong>. Мы уважаем вашу
          конфиденциальность и стремимся защитить ваши персональные данные. Настоящая
          Политика конфиденциальности объясняет, какие данные мы собираем, как мы их
          используем и какие у вас есть права в отношении ваших данных.
        </p>
        <p>
          Используя приложение, вы соглашаетесь с условиями данной Политики
          конфиденциальности. Если вы не согласны с её условиями — пожалуйста,
          не используйте приложение.
        </p>
      </>
    ),
  },
  {
    id: 'data-collected',
    title: '2. Данные, которые мы собираем',
    content: (
      <>
        <p>Мы можем собирать следующие категории данных:</p>
        <div className={styles.dataGrid}>
          <div className={styles.dataCard}>
            <h4>Данные профиля</h4>
            <ul>
              <li>Имя и фамилия</li>
              <li>Фотография профиля</li>
              <li>Регион / местоположение (город)</li>
              <li>Адрес электронной почты</li>
            </ul>
          </div>
          <div className={styles.dataCard}>
            <h4>Данные о тракторе</h4>
            <ul>
              <li>Марка и модель трактора</li>
              <li>Год выпуска</li>
              <li>Фотографии трактора</li>
              <li>Описание и история</li>
            </ul>
          </div>
          <div className={styles.dataCard}>
            <h4>Технические данные</h4>
            <ul>
              <li>Идентификатор устройства</li>
              <li>Версия ОС iOS</li>
              <li>Данные о сбоях (crash logs)</li>
              <li>Статистика использования приложения</li>
            </ul>
          </div>
          <div className={styles.dataCard}>
            <h4>Данные о местоположении</h4>
            <ul>
              <li>Приблизительное местоположение (только с вашего согласия)</li>
              <li>Используется для отображения ближайших участников клуба</li>
            </ul>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'data-use',
    title: '3. Как мы используем ваши данные',
    content: (
      <>
        <p>Собранные данные используются исключительно в следующих целях:</p>
        <ul className={styles.list}>
          <li>Создание и управление вашим аккаунтом в клубе</li>
          <li>Отображение профиля вашего трактора другим участникам</li>
          <li>Обеспечение работы сообщества и функций приложения</li>
          <li>Отправка уведомлений о новых участниках, событиях и обновлениях (только с вашего согласия)</li>
          <li>Улучшение работы и производительности приложения</li>
          <li>Соблюдение требований законодательства</li>
        </ul>
        <div className={styles.notice}>
          Мы <strong>не продаём</strong> ваши персональные данные третьим лицам и не используем
          их в целях таргетированной рекламы.
        </div>
      </>
    ),
  },
  {
    id: 'data-sharing',
    title: '4. Передача данных третьим лицам',
    content: (
      <>
        <p>
          Мы можем передавать ваши данные только в следующих ограниченных случаях:
        </p>
        <ul className={styles.list}>
          <li>
            <strong>Поставщики услуг:</strong> Apple (Sign in with Apple), Firebase (Google) для
            хранения данных и аутентификации — только в объёме, необходимом для работы сервиса.
          </li>
          <li>
            <strong>Другие участники клуба:</strong> ваше имя, фотография профиля, регион и
            информация о тракторе видны другим авторизованным участникам приложения.
          </li>
          <li>
            <strong>Требования закона:</strong> если это необходимо по решению суда или
            требованию уполномоченных органов.
          </li>
        </ul>
        <p>
          Все поставщики услуг, с которыми мы работаем, обязаны обеспечивать защиту
          ваших данных в соответствии с применимым законодательством.
        </p>
      </>
    ),
  },
  {
    id: 'data-storage',
    title: '5. Хранение и защита данных',
    content: (
      <>
        <p>
          Ваши данные хранятся на защищённых серверах с использованием шифрования
          по стандарту TLS/HTTPS при передаче и AES-256 при хранении.
        </p>
        <ul className={styles.list}>
          <li>Мы храним данные только пока вы являетесь пользователем приложения</li>
          <li>После удаления аккаунта данные удаляются в течение 30 дней</li>
          <li>Резервные копии хранятся не более 90 дней</li>
          <li>Доступ к данным имеет только ограниченный круг сотрудников</li>
        </ul>
        <div className={styles.notice}>
          Несмотря на принимаемые меры безопасности, ни одна система не является
          абсолютно защищённой. Мы рекомендуем использовать надёжный пароль и
          не передавать данные аккаунта третьим лицам.
        </div>
      </>
    ),
  },
  {
    id: 'permissions',
    title: '6. Разрешения iOS',
    content: (
      <>
        <p>Приложение может запрашивать следующие разрешения на вашем устройстве:</p>
        <div className={styles.permTable}>
          <div className={styles.permRow}>
            <span className={styles.permIcon}>📷</span>
            <div>
              <strong>Камера и Фото</strong>
              <p>Для съёмки и загрузки фотографий вашего трактора и профиля</p>
            </div>
          </div>
          <div className={styles.permRow}>
            <span className={styles.permIcon}>📍</span>
            <div>
              <strong>Геолокация</strong>
              <p>Для отображения участников клуба рядом с вами (только с разрешения)</p>
            </div>
          </div>
          <div className={styles.permRow}>
            <span className={styles.permIcon}>🔔</span>
            <div>
              <strong>Уведомления</strong>
              <p>Для отправки новостей клуба, событий и ответов на комментарии</p>
            </div>
          </div>
        </div>
        <p>
          Все разрешения являются опциональными. Вы можете отозвать любое разрешение
          в любой момент через <strong>Настройки → Конфиденциальность</strong> на вашем iPhone.
        </p>
      </>
    ),
  },
  {
    id: 'user-rights',
    title: '7. Ваши права',
    content: (
      <>
        <p>В отношении ваших персональных данных вы имеете право:</p>
        <ul className={styles.list}>
          <li><strong>Доступ:</strong> получить копию всех данных, которые мы храним о вас</li>
          <li><strong>Исправление:</strong> обновить или исправить неточные данные прямо в приложении</li>
          <li><strong>Удаление:</strong> запросить полное удаление вашего аккаунта и данных</li>
          <li><strong>Возражение:</strong> отказаться от обработки данных в маркетинговых целях</li>
          <li><strong>Перенос:</strong> получить ваши данные в машиночитаемом формате</li>
        </ul>
        <p>
          Для реализации любого из этих прав свяжитесь с нами по адресу{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Мы ответим в течение
          30 дней.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: '8. Дети',
    content: (
      <p>
        Приложение <strong>{APP_NAME}</strong> не предназначено для лиц младше 13 лет.
        Мы сознательно не собираем персональные данные детей. Если вам стало известно,
        что ребёнок до 13 лет предоставил нам свои данные — пожалуйста, свяжитесь с
        нами, и мы незамедлительно удалим эти данные.
      </p>
    ),
  },
  {
    id: 'changes',
    title: '9. Изменения в политике',
    content: (
      <>
        <p>
          Мы можем обновлять данную Политику конфиденциальности. При существенных
          изменениях мы уведомим вас через приложение или по электронной почте не
          менее чем за 30 дней до вступления изменений в силу.
        </p>
        <p>
          Продолжение использования приложения после вступления изменений в силу
          означает ваше согласие с обновлённой политикой.
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    title: '10. Контакты',
    content: (
      <>
        <p>
          По всем вопросам, связанным с конфиденциальностью ваших данных, обращайтесь:
        </p>
        <div className={styles.contactBox}>
          <div><strong>Организация:</strong> {DEVELOPER_NAME}</div>
          <div>
            <strong>Email:</strong>{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>
      </>
    ),
  },
]

export default function PrivacyPolicy() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>🚜</div>
          <div>
            <h1 className={styles.appName}>{APP_NAME}</h1>
            <p className={styles.appTagline}>Клуб настоящих трактористов</p>
          </div>
        </div>
        <div className={styles.headerTitle}>
          <h2>Политика конфиденциальности</h2>
          <p className={styles.effectiveDate}>Вступает в силу: {EFFECTIVE_DATE}</p>
        </div>
      </header>

      <div className={styles.layout}>
        <nav className={styles.toc}>
          <p className={styles.tocTitle}>Содержание</p>
          <ol className={styles.tocList}>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <main className={styles.content}>
          {sections.map((s) => (
            <section key={s.id} id={s.id} className={styles.section}>
              <h3 className={styles.sectionTitle}>{s.title}</h3>
              <div className={styles.sectionBody}>{s.content}</div>
            </section>
          ))}
        </main>
      </div>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} {DEVELOPER_NAME}. Все права защищены.</p>
        <p>Документ соответствует требованиям Apple App Store Review Guidelines и GDPR.</p>
      </footer>
    </div>
  )
}

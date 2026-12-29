/**
 * Единый пульт настроек лендинга Human Lab (v2).
 * Ссылка на оплату в lava.top, цена, поддержка и слот под лид-магнит меняются здесь в одну строку.
 */
window.SITE_CONFIG = {
  brandName: 'Human Lab',
  trackerName: 'Личный пульт Human OS',

  // Настройки платёжных шлюзов для pop-up окна выбора оплаты
  checkout: {
    // 1. Россия: карты РФ (МИР / Visa / Mastercard) и СБП через lava.top
    ruUrl: 'https://app.lava.top/products/3e835996-f138-42aa-ab23-42649696e120',
    ruReady: true,

    // 2. Украина и весь мир: зарубежные карты, Apple Pay и Google Pay (подставь ссылку Gumroad / Payhip / WayForPay)
    intlUrl: '',
    intlReady: false
  },

  // Совместимость со старым полем (дублирует ruUrl)
  checkoutUrl: 'https://app.lava.top/products/3e835996-f138-42aa-ab23-42649696e120',
  isCheckoutReady: true,

  // Цена (актуальная и старая зачёркнутая)
  priceUsd: 49,
  oldPriceUsd: 79,
  paymentMethodsNote: 'Карты РФ, СБП, зарубежные карты, Apple Pay и Google Pay',
  deliveryNote: 'Мгновенный доступ ко всей базе сразу после оплаты',

  // Контакт поддержки в футере
  supportLabel: 'Поддержка в Telegram',
  supportUrl: 'https://t.me/human_lab_os',

  // Зарезервированный слот под бесплатный лид-магнит
  leadMagnet: {
    enabled: false,
    badge: 'Бесплатный разбор',
    title: 'Попробуй фрагмент системы до покупки',
    description: 'Открой стартовую карту узких мест и один готовый протокол на 14 дней.',
    ctaLabel: 'Открыть бесплатно',
    url: '#'
  }
};

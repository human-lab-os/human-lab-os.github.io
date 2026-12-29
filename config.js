/**
 * Единый пульт настроек лендинга Human Lab (v2).
 * Ссылка на оплату в lava.top, цена, поддержка и слот под лид-магнит меняются здесь в одну строку.
 */
window.SITE_CONFIG = {
  brandName: 'Human Lab',
  trackerName: 'Личный пульт Human OS',

  // Ссылка на карточку товара в lava.top (подставь финальный URL перед публикацией)
  checkoutUrl: 'https://app.lava.top/products/3e835996-f138-42aa-ab23-42649696e120',
  isCheckoutReady: true,

  // Цена (актуальная и старая зачёркнутая)
  priceUsd: 49,
  oldPriceUsd: 79,
  paymentMethodsNote: 'Карты РФ, СНГ и зарубежных банков через lava.top',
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

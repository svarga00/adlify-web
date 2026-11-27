/**
 * Nová štruktúra služieb (27. 11. 2026): štyri piliere, každý s podstránkami.
 * `href` vedie na novú stránku, ak už existuje; inak na pôvodnú alebo na prehľad služieb.
 * Zatiaľ len slovensky.
 */
export interface Sluzba { slug: string; nazov: string; veta: string; href: string; nova?: boolean }
export interface Pilier { slug: string; nazov: string; veta: string; preKoho: string; sluzby: Sluzba[] }

export const PILIERE: Pilier[] = [
  {
    slug: 'reklama', nazov: 'Reklama',
    veta: 'Kampane, ktoré privedú ľudí, čo práve hľadajú to, čo ponúkate.',
    preKoho: 'Pre firmy, ktoré chcú viac dopytov alebo objednávok a vedieť, koľko ich jedna stojí.',
    sluzby: [
      { slug: 'google-ads', nazov: 'Google Ads', veta: 'Vyhľadávanie, Nákupy a YouTube', href: '/sluzby/google-ads' },
      { slug: 'meta-ads', nazov: 'Meta Ads', veta: 'Facebook a Instagram', href: '/sluzby/meta-ads' },
      { slug: 'reklama-v-okoli', nazov: 'Reklama v okolí', veta: 'Pre remeselníkov a lokálne firmy', href: '/sluzby#reklama' },
      { slug: 'tiktok-linkedin', nazov: 'TikTok a LinkedIn', veta: 'Keď je vaša cieľovka práve tam', href: '/sluzby#reklama' },
      { slug: 'meranie', nazov: 'Meranie a reporty', veta: 'Aby ste videli, čo sa vám vracia', href: '/sluzby/meranie' },
    ],
  },
  {
    slug: 'weby-a-e-shopy', nazov: 'Weby a e-shopy',
    veta: 'Web alebo e-shop, ktorý vyzerá dôveryhodne a privádza zákazníkov.',
    preKoho: 'Pre toho, kto web nemá, má starý, alebo chce začať predávať online.',
    sluzby: [
      { slug: 'web-pre-remeselnika', nazov: 'Web pre remeselníka', veta: 'Jednoduchý web, ktorý nosí dopyty', href: '/sluzby#weby-a-e-shopy' },
      { slug: 'firemny-web', nazov: 'Firemný web', veta: 'Prezentácia firmy a služieb', href: '/sluzby/web' },
      { slug: 'e-shopy', nazov: 'E-shop', veta: 'Shoptet, Upgates, Shopify, WooCommerce', href: '/sluzby/e-shopy', nova: true },
      { slug: 'sprava-webu', nazov: 'Správa webu', veta: 'Aktualizácie, úpravy, dohľad', href: '/sluzby#weby-a-e-shopy' },
      { slug: 'vyvoj-na-mieru', nazov: 'Úpravy a vývoj na mieru', veta: 'Funkcie, ktoré platforma nemá', href: '/sluzby#weby-a-e-shopy' },
    ],
  },
  {
    slug: 'expanzia', nazov: 'Expanzia na nový trh',
    veta: 'Predaj v Česku, na Slovensku a v Maďarsku bez toho, aby ste tam mali človeka.',
    preKoho: 'Pre e-shopy, ktorým sa doma darí a chcú ďalší trh.',
    sluzby: [
      { slug: 'expanzia-e-shopu', nazov: 'Expanzia e-shopu', veta: 'Kampane, feed a texty v jazyku trhu', href: '/sluzby#expanzia' },
      { slug: 'audit-trhu', nazov: 'Audit trhu', veta: 'Čo vás na novom trhu čaká a koľko to stojí', href: '/sluzby#expanzia' },
      { slug: 'lokalizacia', nazov: 'Lokalizácia e-shopu', veta: 'Preklad, doprava, platby, mena', href: '/sluzby#expanzia' },
    ],
  },
  {
    slug: 'automatizacie', nazov: 'Automatizácie a aplikácie',
    veta: 'Menej ručnej práce. Systémy, ktoré si dáta posielajú samy.',
    preKoho: 'Pre firmy, kde sa to isté prepisuje z jedného miesta na druhé.',
    sluzby: [
      { slug: 'automatizacia-procesov', nazov: 'Automatizácia procesov', veta: 'Dopyty, ponuky, upomienky, reporty', href: '/sluzby#automatizacie' },
      { slug: 'prepojenie-systemov', nazov: 'Prepojenie systémov', veta: 'E-shop, sklad, účtovníctvo, CRM', href: '/sluzby#automatizacie' },
      { slug: 'aplikacia-na-mieru', nazov: 'Aplikácia na mieru', veta: 'Portál, kalkulačka, interný nástroj', href: '/sluzby#automatizacie' },
    ],
  },
];

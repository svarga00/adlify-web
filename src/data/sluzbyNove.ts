/**
 * Nová štruktúra služieb (27. 11. 2026): štyri piliere, každý s podstránkami.
 * `href` vedie na novú stránku, ak už existuje; inak na pôvodnú alebo na prehľad služieb.
 * Zatiaľ len slovensky.
 */
export interface Sluzba { slug: string; nazov: string; veta: string; href: string; ikona: string; nova?: boolean }
export interface Pilier { slug: string; nazov: string; veta: string; preKoho: string; ikona: string; sluzby: Sluzba[] }

export const PILIERE: Pilier[] = [
  {
    slug: 'reklama', ikona: 'megafon', nazov: 'Reklama',
    veta: 'Kampane, ktoré privedú ľudí, čo práve hľadajú to, čo ponúkate.',
    preKoho: 'Pre firmy, ktoré chcú viac dopytov alebo objednávok a vedieť, koľko ich jedna stojí.',
    sluzby: [
      { slug: 'google-ads', ikona: 'hladat', nazov: 'Google Ads', veta: 'Vyhľadávanie, Nákupy a YouTube', href: '/sluzby/google-ads' },
      { slug: 'meta-ads', ikona: 'sprava', nazov: 'Meta Ads', veta: 'Facebook a Instagram', href: '/sluzby/meta-ads' },
      { slug: 'reklama-v-okoli', ikona: 'miesto', nazov: 'Reklama v okolí', veta: 'Pre remeselníkov a lokálne firmy', href: '/sluzby/reklama-v-okoli' },
      { slug: 'tiktok-linkedin', ikona: 'video', nazov: 'TikTok a LinkedIn', veta: 'Keď je vaša cieľovka práve tam', href: '/sluzby/tiktok-a-linkedin' },
      { slug: 'meranie', ikona: 'graf', nazov: 'Meranie a reporty', veta: 'Aby ste videli, čo sa vám vracia', href: '/sluzby/meranie' },
    ],
  },
  {
    slug: 'weby-a-e-shopy', ikona: 'monitor', nazov: 'Weby a e-shopy',
    veta: 'Web alebo e-shop, ktorý vyzerá dôveryhodne a privádza zákazníkov.',
    preKoho: 'Pre toho, kto web nemá, má starý, alebo chce začať predávať online.',
    sluzby: [
      { slug: 'web-pre-remeselnika', ikona: 'kluc', nazov: 'Web pre remeselníka', veta: 'Jednoduchý web, ktorý nosí dopyty', href: '/sluzby/web-pre-remeselnika' },
      { slug: 'firemny-web', ikona: 'budova', nazov: 'Firemný web', veta: 'Prezentácia firmy a služieb', href: '/sluzby/firemny-web' },
      { slug: 'e-shopy', ikona: 'kosik', nazov: 'E-shop', veta: 'Shoptet, Upgates, Shopify, WooCommerce', href: '/sluzby/e-shopy', nova: true },
      { slug: 'sprava-webu', ikona: 'obnova', nazov: 'Správa webu', veta: 'Aktualizácie, úpravy, dohľad', href: '/sluzby/sprava-webu' },
      { slug: 'vyvoj-na-mieru', ikona: 'kod', nazov: 'Úpravy a vývoj na mieru', veta: 'Funkcie, ktoré platforma nemá', href: '/sluzby/upravy-a-vyvoj' },
    ],
  },
  {
    slug: 'expanzia', ikona: 'svet', nazov: 'Expanzia na nový trh',
    veta: 'Predaj v Česku, na Slovensku a v Maďarsku bez toho, aby ste tam mali človeka.',
    preKoho: 'Pre e-shopy, ktorým sa doma darí a chcú ďalší trh.',
    sluzby: [
      { slug: 'expanzia-e-shopu', ikona: 'svet', nazov: 'Expanzia e-shopu', veta: 'Kampane, feed a texty v jazyku trhu', href: '/sluzby/expanzia-eshopu' },
      { slug: 'audit-trhu', ikona: 'audit', nazov: 'Audit trhu', veta: 'Čo vás na novom trhu čaká a koľko to stojí', href: '/sluzby/audit-trhu' },
      { slug: 'lokalizacia', ikona: 'jazyk', nazov: 'Lokalizácia e-shopu', veta: 'Preklad, doprava, platby, mena', href: '/sluzby/lokalizacia-eshopu' },
    ],
  },
  {
    slug: 'automatizacie', ikona: 'blesk', nazov: 'Automatizácie a aplikácie',
    veta: 'Menej ručnej práce. Konfigurátory, formuláre a systémy, ktoré si dáta posielajú samy.',
    preKoho: 'Pre firmy, kde sa to isté prepisuje z jedného miesta na druhé.',
    sluzby: [
      { slug: 'automatizacia-procesov', ikona: 'blesk', nazov: 'Automatizácia procesov', veta: 'Dopyty, ponuky, upomienky, reporty', href: '/sluzby/automatizacia-procesov' },
      { slug: 'prepojenie-systemov', ikona: 'prepojenie', nazov: 'Prepojenie systémov', veta: 'E-shop, sklad, účtovníctvo, CRM', href: '/sluzby/prepojenie-systemov' },
      { slug: 'konfigurator-produktov', ikona: 'kocka', nazov: 'Konfigurátor produktov', veta: 'Zákazník si výrobok poskladá sám, aj v 3D', href: '/sluzby/konfigurator-produktov' },
      { slug: 'dopytovy-formular', ikona: 'formular', nazov: 'Dopytový formulár na mieru', veta: 'Podrobný dopyt krok za krokom, s cenou hneď', href: '/sluzby/dopytovy-formular' },
      { slug: 'crm-a-nacenovanie', ikona: 'audit', nazov: 'Interné CRM a naceňovanie', veta: 'Zákazky, cenové ponuky a faktúry na jednom mieste', href: '/sluzby/crm-a-nacenovanie', nova: true },
      { slug: 'aplikacia-na-mieru', ikona: 'aplikacia', nazov: 'Aplikácia na mieru', veta: 'Portál, kalkulačka, interný nástroj', href: '/sluzby/aplikacia-na-mieru' },
    ],
  },
];

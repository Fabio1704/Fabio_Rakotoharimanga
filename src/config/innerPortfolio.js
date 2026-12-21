/**
 * Configuration du portfolio affiché à l'intérieur de l'écran TV du Bureau 3D
 * (et utilisé en repli sur mobile < 760px ou sans WebGL).
 *
 * - Par défaut : pointe vers la route locale '/portfolio-interne' (composant React isolé,
 *   zéro blocage X-Frame-Options et styles parfaitement isolés).
 * - Pour brancher un autre site/portfolio externe, définissez VITE_INNER_PORTFOLIO_URL
 *   dans .env ou modifiez directement INNER_PORTFOLIO_CONFIG.url ci-dessous.
 */
export const INNER_PORTFOLIO_CONFIG = {
  url: import.meta.env.VITE_INNER_PORTFOLIO_URL || '/portfolio-interne',
  title: 'Portfolio de Fabio Rakotoharimanga',
  links: {
    capBudget: 'https://cap-budget-madagascar-zn275j.freebuff.site/',
    salesTracker: 'https://sales-tracker-pro-v2.vercel.app/',
    portfolio: 'https://fabio-rakotoharimanga.vercel.app',
    github: 'https://github.com/Fabio1704',
    email: 'tahiantsoaFabio17@gmail.com',
  },
};

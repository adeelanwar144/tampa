-- Idempotent SEO cleanup for production D1 (`tampa-bay-guide`).
-- Safe to re-run. Does not delete rows; duplicate listings are quarantined
-- so 301s in the app can keep the dropped URLs resolving.
--
-- Apply:
--   npx wrangler d1 execute tampa-bay-guide --remote --file=db/migrate-seo-dedupe-places.sql
--   npx wrangler d1 execute tampa-bay-guide --local --file=db/migrate-seo-dedupe-places.sql

-- Duplicate businesses: keep the stronger slug, quarantine the extra listing.
UPDATE places SET listing_quarantined = 1 WHERE slug IN (
  'circle-k-10',
  'ed-larcoms-garage',
  'hunters-brunch-shack',
  'kampsen-hearing-2',
  'lowes-5',
  'ludeks-european-auto-service',
  'm-e-p-foods-2',
  'mobil-7',
  'universal-cell-champs-bayside-2',
  'rusty-pelican-2'
);

-- Bare hostname stored without a scheme. The place template also prefixes https://.
UPDATE places
SET website = 'https://www.sohotan.com'
WHERE slug = 'soho-tan'
  AND (website = 'www.sohotan.com' OR website = 'http://www.sohotan.com' OR website = 'https://www.sohotan.com');

-- Dead business sites from the Dec 26, 2026 crawl.
UPDATE places
SET website = NULL
WHERE slug = 'stepps-towing-and-heavy-transport'
  AND website LIKE '%steppstowing.com%';

UPDATE places
SET website = NULL
WHERE slug = 'bb-mart'
  AND website LIKE '%ethiopian-mart-in-tampa.business.site%';

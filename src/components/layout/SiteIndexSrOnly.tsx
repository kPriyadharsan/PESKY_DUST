import { Link } from 'react-router';
import {
  getAllCategories,
  getAllFamilies,
  getAllShowcaseEntries,
} from '../../data/selectors.ts';
import { formatUsd } from '../../lib/format.ts';

const PRIMARY_SITE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Collection Overview' },
  { to: '/about', label: 'Material Archive' },
  { to: '/lab', label: 'Studio Lab' },
  { to: '/films', label: 'Motion Archive' },
  { to: '/contact', label: 'Studio Desk' },
] as const;

export function SiteIndexSrOnly() {
  const categories = getAllCategories();
  const families = getAllFamilies();
  const entries = getAllShowcaseEntries();

  return (
    <nav aria-label="Site index" className="sr-only">
      <ul>
        {PRIMARY_SITE_LINKS.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>

      <h2>Product Categories</h2>
      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            <Link to={`/shop?category=${category.id}`}>
              {category.label} ({category.familyCount} product families, {category.skuCount} editions)
            </Link>
          </li>
        ))}
      </ul>

      <h2>Product Families</h2>
      <ul>
        {families.map((family) => (
          <li key={family.slug}>
            <Link to={`/shop/${family.slug}`}>{family.name}</Link>
          </li>
        ))}
      </ul>

      <h2>All Catalog Editions (Illustrative Demo USD)</h2>
      <ul>
        {entries.map(({ family, variant }) => (
          <li key={variant.sku}>
            <Link to={`/shop/${family.slug}?variant=${variant.id}`}>
              {family.name} — {variant.editionLabel} ({variant.sku}), {formatUsd(variant.priceCents)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

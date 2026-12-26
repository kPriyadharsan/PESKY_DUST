import { Link } from 'react-router';
import { useCms } from '../../state/cmsStore.tsx';

export function SiteIndexSrOnly() {
  const { categories, products } = useCms();

  return (
    <nav aria-label="Site index" className="sr-only">
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Collection Overview</Link></li>
        <li><Link to="/about">About us</Link></li>
        <li><Link to="/lab">Bestsellers Lab</Link></li>
        <li><Link to="/films">Motion Pictures</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/admin">Demo Admin Panel</Link></li>
      </ul>

      <h2>Product Categories</h2>
      <ul>
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link to={`/shop?category=${cat.id}`}>
              {cat.label} ({cat.familyCount} product families, {cat.skuCount} editions)
            </Link>
          </li>
        ))}
      </ul>

      <h2>Product Families</h2>
      <ul>
        {products.map((family) => (
          <li key={family.slug}>
            <Link to={`/shop/${family.slug}`}>{family.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

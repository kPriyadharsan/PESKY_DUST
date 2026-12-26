import { useParams } from 'react-router';
import { ProductDetailView } from '../components/pdp/ProductDetailView.tsx';

export function ProductRoute() {
  const { slug } = useParams();
  return <ProductDetailView slug={slug} />;
}

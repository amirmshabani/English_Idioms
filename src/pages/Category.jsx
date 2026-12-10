import { useParams } from 'react-router-dom';
import CategorySection from '../components/CategorySection';
import { getCategory } from '../data/idioms';
import NotFoundPage from './NotFoundPage';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const category = getCategory(categoryId);

  if (!category) return <NotFoundPage />;

  return <CategorySection category={category} />;
}

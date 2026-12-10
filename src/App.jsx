import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import {
  HomePage,
  AboutPage,
  CategoryPage,
  ContactPage,
  NotFoundPage,
} from './pages';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        {/* /daily-life, /business, /lovely, /travel — validated inside the page. */}
        <Route path=":categoryId" element={<CategoryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

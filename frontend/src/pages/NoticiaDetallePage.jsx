
import { useParams } from 'react-router-dom';

import NoticiaDetalle from '../components/NoticiaDetalle';

function NoticiaDetallePage() {
  const { slug } = useParams();

  return <NoticiaDetalle slug={slug} />;
}

export default NoticiaDetallePage;

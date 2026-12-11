import { useParams } from 'react-router-dom';

export default function MoviePage() {
  const { id } = useParams();

  return <h1>Film {id}</h1>;
}

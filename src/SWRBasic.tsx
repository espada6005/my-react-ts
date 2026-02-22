import useSWR from 'swr';
import fetcher, { type WeatherType } from './fetcher';

export default function SWRBasic() {
  const endpoint = 'https://dummyjson.com/products/1';
  const { data, isLoading, error } = useSWR<WeatherType, Error>(endpoint, fetcher);

  if (isLoading) { return <p>Loading...</p>; }
  if (error) { return <p>Error: {error.message}</p>; }

  return (
    <figure>
      <img
        src={data?.thumbnail}
        alt={data?.title} />
      <figcaption>id: {data?.id}</figcaption>
      <figcaption>description: {data?.description}</figcaption>
    </figure>
  );
}

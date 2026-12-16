export const metadata = {
  title: 'Restaurants — Addis Eats',
  description: 'Browse all restaurants available on Addis Eats.',
};

async function getRestaurants() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/restaurants?limit=20`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch restaurants');
  return res.json();
}

export default async function RestaurantsPage() {
  const restaurants = await getRestaurants();

  return (
    <div className="container" style={{ padding: '3rem 1rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--color-primary-dark)' }}>
        Restaurants
      </h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
        {restaurants.length} restaurants available across Addis Ababa.
      </p>

      <div className="grid-cards">
        {restaurants.map((r) => (
          <div key={r.id} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{r.name}</h2>
            <span style={{
              display: 'inline-block',
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary-dark)',
              borderRadius: '999px',
              padding: '0.2rem 0.75rem',
              fontSize: '0.8rem',
              fontWeight: 600,
              width: 'fit-content',
            }}>
              {r.area}
            </span>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              Delivery fee: <strong>ETB {r.deliveryFeeEtb}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

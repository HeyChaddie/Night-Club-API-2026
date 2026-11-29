import { Suspense } from "react";

export default function Eventlistingdetail({ searchParams }) {
  return (
    <section>
      <Suspense fallback={<p className="text-white">Loading...</p>}>
        <FetchDetailData />
      </Suspense>
    </section>
  );
}

async function FetchDetailData({ searchParams }) {
  const { id } = await searchParams;

  const detaljeprodukt = await getProduct(id);

  return <Detaljeprodukt detaljeprodukt={detaljeprodukt} />;
}

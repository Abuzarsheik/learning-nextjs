export default function ProductDeatil({
  params,
}: {
  params: { productid: string };
}) {
  const { productid } = params;

  return <h1>Details of product {productid}</h1>;
}

export default function Review({ params }: { params: { productid: string } }) {
  return (
    <>
      <h1>Reviews for Product {params.productid}</h1>
      <h2>Review 1</h2>
      <h2>Review 2</h2>
      <h2>Review 3</h2>
      <h2>Review 4</h2>
    </>
  );
}

import { notFound } from "next/navigation";

export default function ReviewDetails({
  params,
}: {
  params: { reviewid: string; productid: string };
}) {
  const { reviewid, productid } = params;
  if (parseInt(reviewid) > 1000) {
    notFound();
  }
  return (
    <h1>
      {reviewid} Review of Product {productid}
    </h1>
  );
}

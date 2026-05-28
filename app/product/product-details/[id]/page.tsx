import React from "react";

const ProductDetails = async ({ params }: { params: { id: string } }) => {
  const id = params.id;

  return <div>ProductDetails {id}</div>;
};

export default ProductDetails;

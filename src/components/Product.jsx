

const Product = ({product}) => {

    const {name,id, title,description, price} = product;
    return (
       <div className="card w-96 bg-base-100 card-md shadow-sm">
  <div className="card-body">
    <p>{id}</p>
    <h2 className="card-title">{name}</h2>
    <p>{description}</p>
    <p>${price.toFixed(2)}</p>
    <div className="justify-end card-actions">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
    );
};

export default Product;
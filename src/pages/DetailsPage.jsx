import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { SiOpenproject } from "react-icons/si";
import { IoMdPricetag } from "react-icons/io";
import { FaArrowLeft } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";

import Loader from "../components/Loader";
// import { useProductDetail } from "../context/ProductsContext";

import styles from "./DetailsPage.module.css";
import { fetchProducts } from "../features/product/productSlice";

function DetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch()

  // dispatching in mounting fase
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  // const productDetail = useProductDetail(+id);
  const productDetail = useSelector(store => store.product.products.find(i => i.id === +id))
  console.log(productDetail);

  if (!productDetail) return <Loader />;
  return (
    <div className={styles.container}>
      <img src={productDetail.image} alt={productDetail.title} />
      <div className={styles.information}>
        <h3 className={styles.title}>{productDetail.title}</h3>
        <p className={styles.description}>{productDetail.description}</p>
        <p className={styles.category}>
          <SiOpenproject />
          {productDetail.category}
        </p>
        <div>
          <span className={styles.price}>
            <IoMdPricetag />
            {productDetail.price} $
          </span>
          <Link to="/products">
            <FaArrowLeft />
            <span>Back to Shop</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DetailsPage;

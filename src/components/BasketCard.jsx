import { MdDeleteOutline } from "react-icons/md";
import { useDispatch } from "react-redux";

import { shortenText } from "../helpers/helper";
import {decrease, increase, removeItem} from "../features/cart/cartSlice"

import styles from "./BasketCard.module.css"

function BasketCard({ data }) {

    const {image, title,quantity, price} = data

    const dispatch = useDispatch()

  return (
    <div className={styles.card}>
      <img src={image} alt={title} />
      <div className={styles.title}>
      <p>{shortenText(title)}</p>
    <p>{price * quantity} $</p>
      </div>
      <div className={styles.actions}>
        {quantity === 1 && (
          <button onClick={() => dispatch(removeItem(data))}>
            <MdDeleteOutline />
          </button>
        )}
        {quantity > 1 && <button onClick={() => dispatch(decrease(data))}>-</button>}
        <span>{quantity}</span>
        <button onClick={() => dispatch(increase(data))}>+</button>
      </div>
    </div>
  );
}

export default BasketCard;

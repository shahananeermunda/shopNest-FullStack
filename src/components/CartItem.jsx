import { Trash2 } from "lucide-react";

function CartItem({ item, onIncrease, onDecrease, onRemove, formatPrice }) {
  const name = item.title || item.name;
  const image =
    item.thumbnail ||
    item.image ||
    item.images?.[0] ||
    "/placeholder.png";

  return (
    <article
      className="cart-item"
      key={item.cartItemId || `${(item._id || item.id)}-${item.size || ""}`}
    >
      <div className="cart-item-image">
        <img src={image} alt={name} />
      </div>

      <div className="cart-item-details">
        <h2>{name}</h2>

        {item.size && (
          <p className="cart-item-size">Size: {item.size}</p>
        )}

        <p className="cart-item-price">
          {formatPrice(Number(item.price) || 0)}
        </p>

        <div className="cart-item-actions">
          <div
            className="quantity-control"
            aria-label={`Quantity for ${name}`}
          >
            <button
              type="button"
              onClick={() => onDecrease((item._id || item.id))}
              aria-label="Decrease quantity"
            >
              −
            </button>

            <span>{item.quantity}</span>

            <button
              type="button"
              onClick={() => onIncrease((item._id || item.id))}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="remove-item"
            onClick={() => onRemove((item._id || item.id), item.size)}
          >
            <Trash2 size={15} />
            Remove
          </button>
        </div>
      </div>

      <div className="cart-item-total">
        {formatPrice((Number(item.price) || 0) * item.quantity)}
      </div>
    </article>
  );
}

export default CartItem;

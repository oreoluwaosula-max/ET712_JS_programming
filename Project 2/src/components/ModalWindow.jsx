function ModalWindow({ product, onClose }) {
  if (!product) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={onClose}>

      <div
        className="modal-content"
        onClick={(event) => event.stopPropagation()}
      >

        <button
          className="modal-close"
          onClick={onClose}
        >
          &times;
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="modal-image"
        />

        <div className="modal-info">

          <p className="modal-category">
            {product.category}
          </p>

          <h2>{product.name}</h2>

          <p>{product.description}</p>

          <h3>${product.price.toFixed(2)}</h3>

        </div>

      </div>

    </div>
  );
}

export default ModalWindow;

import React from "react";
import { useFavorites } from "../context/FavoritesContext";
import { useCart } from "react-use-cart";
import { Link } from "react-router-dom";
import AllCompo from "../Components/AllCompo";
import Footer from "../Components/Footer";

function Favorites() {
  const { favorites, removeFromFavorites } = useFavorites();
  const { addItem } = useCart();

  if (favorites.length === 0) {
    return (
      <>
        <AllCompo />
        <div
          className="d-flex flex-column justify-content-center align-items-center"
          style={{ height: "60vh" }}
        >
          <i
            className="bi bi-cart-x"
            style={{ fontSize: "5rem", color: "#0d6efd" }}
          ></i>
          <h3 className="text-center my-4">Your Favorites is Empty...</h3>
          <Link to="/shop" className="btn btn-primary btn-lg">
            Back to Shop
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <AllCompo />
      <div className="container my-5">
        <h2 className="mb-4">Your Favorites</h2>
        <div className="row">
          {favorites.map((item) => (
            <div key={item.id} className="col-md-3 mb-4">
              <div className="card h-100">
                <img
                  src={item.images[0]}
                  className="card-img-top"
                  alt={item.title}
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text">${item.price}</p>
                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => addItem(item)}
                    >
                      Add to Cart
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => removeFromFavorites(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Favorites;

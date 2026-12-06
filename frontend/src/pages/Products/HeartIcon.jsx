import { useEffect } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  addToFavorites,
  removeFromFavorites,
  setFavorites,
} from "../../redux/features/favorites/favoriteSlice";

import {
  addFavoriteToLocalStorage,
  getFavoritesFromLocalStorage,
  removeFavoriteFromLocalStorage,
} from "../../Utils/localStorage";

const HeartIcon = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);
  const favorites = useSelector((state) => state.favorites) || [];
  const isFavorite = Boolean(userInfo) && favorites.some((p) => p._id === product._id);

  useEffect(() => {
    const favoritesFromLocalStorage = userInfo?._id
      ? getFavoritesFromLocalStorage(userInfo._id)
      : [];
    dispatch(setFavorites(favoritesFromLocalStorage));
  }, [dispatch, userInfo?._id]);

  const toggleFavorites = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!userInfo) {
      toast.info("Please sign in to save favorites");
      navigate("/login");
      return;
    }

    if (isFavorite) {
      dispatch(removeFromFavorites(product));
      removeFavoriteFromLocalStorage(product._id, userInfo._id);
    } else {
      dispatch(addToFavorites(product));
      addFavoriteToLocalStorage(product, userInfo._id);
    }
  };

  return (
    <div
      className="absolute top-2 right-5 cursor-pointer"
      onClick={toggleFavorites}
    >
      {isFavorite ? (
        <FaHeart className="text-pink-500" />
      ) : (
        <FaRegHeart className="text-white" />
      )}
    </div>
  );
};

export default HeartIcon;

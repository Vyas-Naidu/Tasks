import { useEffect, useState } from "react";
import ImageCard from "./ImageCard";
import Loader from "./Loader";
import "../styles/ImageGallery.css";

function ImageGallery() {
  // Store all fetched images
  const [images, setImages] = useState([]);

  // Track current page
  const [page, setPage] = useState(1);

  // Loading state
  const [loading, setLoading] = useState(false);

  // Error state
  const [error, setError] = useState("");

  /*
    FETCH IMAGES EFFECT
    Runs whenever page changes
  */
  useEffect(() => {
    async function fetchImages() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://picsum.photos/v2/list?page=${page}&limit=10`
        );

        // Handle API failure
        if (!response.ok) {
          throw new Error("Failed to fetch images");
        }

        const data = await response.json();

        /*
          Append new images
          Important:
          Do NOT replace old images
        */
        setImages((prevImages) => [
          ...prevImages,
          ...data,
        ]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchImages();
  }, [page]);

  /*
    INFINITE SCROLL EFFECT
  */
  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;

      const windowHeight = window.innerHeight;

      const fullHeight =
        document.documentElement.scrollHeight;

      /*
        Detect near bottom
      */
      if (
        scrollTop + windowHeight >= fullHeight - 200 &&
        !loading
      ) {
        setPage((prevPage) => prevPage + 1);
      }
    }

    // Add scroll listener
    window.addEventListener("scroll", handleScroll);

    /*
      Cleanup function
      Prevents memory leaks
    */
    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, [loading]);

  return (
    <div className="gallery-wrapper">
      {/* Image Grid */}
      <div className="gallery">
        {images.map((image) => (
          <ImageCard
            key={image.id}
            image={image}
          />
        ))}
      </div>

      {/* Loading Spinner */}
      {loading && <Loader />}

      {/* Error Message */}
      {error && (
        
        <p className="error">
          {error}
        </p>
      )}
    </div>
  );
}

export default ImageGallery;
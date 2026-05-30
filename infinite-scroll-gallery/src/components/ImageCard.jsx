import "../styles/ImageCard.css";

function ImageCard({ image }) {
  return (
    <div className="card">
      <img
        src={image.download_url}
        alt={image.author}
      />
      <p>{image.author}</p>
    </div>
  );
}

export default ImageCard;
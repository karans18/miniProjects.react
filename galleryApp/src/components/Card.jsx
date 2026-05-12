
const Card = ({ e }) => {
  return (
    <div>
      <a href={e.url} target="_blank">
        <div className="h-40 w-44 overflow-x-hidden bg-white rounded-xl ">
          <img
            className="h-full object-cover"
            src={e.download_url}
            loading="lazy"
          />
        </div>
        <h2 className="font-bold">{e.author}</h2>
      </a>
    </div>
  );
};

export default Card;

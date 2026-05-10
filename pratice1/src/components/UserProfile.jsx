import "../app.css";
import { Search, UserPlus } from "lucide-react";

const UserProfile = ({
  img,
  name,
  username,
  description,
  points,
  friends,
  joindate,
}) => {
  return (
    <div className="header">
      <img src={img} alt="Profile Pic" />

      <button>
        <Search size={18} strokeWidth={1.8} />
      </button>

      <button>
        <UserPlus size={18} strokeWidth={1.8} />
      </button>

      <h1>{name}</h1>
      <span>{username}</span>

      <div className="center">{description}</div>

      <div className="footer">
        <span> {points}points</span>
        <span>{friends}friends</span>
        <span>{joindate}</span>
      </div>
    </div>
  );
};

export default UserProfile;

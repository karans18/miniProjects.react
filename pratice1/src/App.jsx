import UserProfile from "./components/UserProfile";
import User from "./data/User.json";
import "./app.css";
const App = () => {
  return (
    <div className="container">
      {User.map((user, index) => {
        return (
          <UserProfile
            key={index}
            img={user.image}
            name={user.name}
            username={user.username}
            description={user.description}
            points={user.points}
            friends={user.friends}
            joindate={user.joinDate}
          />
        );
      })}
    </div>
  );
};

export default App;

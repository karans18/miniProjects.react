import { useState } from "react";

const App = () => {
  // const [input, setinput] = useState("");
  // const read = (e) => {
  //   setinput(e.target.value);
  // };
  // return (
  //   <div>
  //     <input
  //       className="bg-gray-900 text-amber-300"
  //       onChange={read}
  //       type="text"
  //       placeholder="Enter your name"
  //     />
  //     <h1>Hello {input}</h1>
  //   </div>
  // );
  // const [count, setcount] = useState();
  // const character = (e) => {
  //   setcount(e.target.value.length);
  // };

  // return (
  //   <div>
  //     <input
  //       onChange={character}
  //       type="text"
  //       placeholder="Enter your details"
  //     />
  //     <h1>Character Count : {count}</h1>
  //   </div>
  // );
  // const [bg, setBg] = useState("white");

  // return (
  //   <div
  //     style={{
  //       backgroundColor: bg,
  //       height: "100vh",
  //       display: "flex",
  //       justifyContent: "center",
  //       alignItems: "center",
  //       gap: "10px",
  //       transition: "background-color 0.3s ease", // Smooth transition effect
  //     }}
  //   >
  //     <button onClick={() => setBg("red")}>Red</button>
  //     <button onClick={() => setBg("green")}>Green</button>
  //     <button onClick={() => setBg("blue")}>Blue</button>
  //     <button onClick={() => setBg("white")}>Reset</button>
  //   </div>
  // );

  const [title, setTitle] = useState();
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(title);

    setTitle("");
  };
  return (
    <div>
      <form onSubmit={submitHandler}>
        <input
          className="border px-2 py-1 rounded-md"
          type="text"
          placeholder="Enter your Name"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <button className="bg-amber-900 text-white px-3 py-1 rounded">
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;

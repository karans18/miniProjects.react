import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const getData = async () => {
    const response = await axios.get(
      ` https://picsum.photos/v2/list?page=${index}&limit=2`,
    );
    setUserData(response.data);
  };

  useEffect(
    function () {
      getData();
    },
    [index],
  );
  let printUserdata = (
    <h3 className="text-blue-300 text-xs absolute top-1/2 left-1/2 -translatex--1/2">
      Loading...
    </h3>
  );
  if (userData.length > 0) {
    printUserdata = userData.map((e, id) => {
      return (
        <div key={id}>
          <Card e={e} />
        </div>
      );
    });
  }
  return (
    <div className="bg-black overflow-auto h-screen p-4 text-white">
      <div className="flex h-[82%] flex-wrap gap-4 p-2">{printUserdata}</div>

      <div className="flex justify-center gap-6 items-center p-4">
        <button
          style={{ display: index === 1 ? "none" : "block" }}
          onClick={() => {
            if (index === 1) {
              return;
            }
            setIndex(index - 1);
            setUserData([]);
          }}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
        >
          Prev
        </button>

        <h4>Page {index}</h4>
        <button
          onClick={() => {
            setUserData([]);
            setIndex(index + 1);
          }}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;

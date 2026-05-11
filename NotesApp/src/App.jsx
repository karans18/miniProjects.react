import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const submitHandler = (e) => {
    e.preventDefault();
    if (title.trim() === "" || details.trim() === "") {
      return;
    }

    // EDIT MODE

    if (editIndex !== null) {
      const copyTask = [...task];

      copyTask[editIndex] = { title, details };

      setTask(copyTask);

      setEditIndex(null);
    }

    // ADD MODE
    else {
      const copyTask = [...task];

      copyTask.push({ title, details });

      setTask(copyTask);
    }

    setTitle("");
    setDetails("");
  };

  const deleteNote = (id) => {
    const premission = confirm("Are you sure to delete this note?");
    if (!premission) {
      return;
    } else {
      const updatedTask = task.filter((elem, index) => {
        return index !== id;
      });

      setTask(updatedTask);
    }
  };
  const editNote = (id) => {
    const selectedTask = task[id];

    setTitle(selectedTask.title);
    setDetails(selectedTask.details);

    setEditIndex(id);
  };

  return (
    <div className="h-screen lg:flex bg-black text-white">
      {/* Left Section */}
      <form
        onSubmit={submitHandler}
        className="flex gap-4 lg:w-1/2 p-10 flex-col items-start"
      >
        <h1 className="text-4xl mb-2 font-bold">Add Notes</h1>

        {/* First Input */}
        <input
          required
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 w-full font-medium py-2 border-2 outline-none rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Second Input */}
        <textarea
          required
          className="px-5 w-full font-medium h-32 py-2 border-2 outline-none rounded"
          placeholder="Write Details here"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <button className="bg-white active:scale-95 font-medium w-full outline-none text-black px-5 py-2 rounded">
          {editIndex !== null ? "Update Note" : "Add Note"}
        </button>
      </form>

      {/* Right Section */}
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>

        <div className="flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto">
          {task.map((elem, id) => {
            return (
              <div
                key={id}
                className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
              >
                <div>
                  <h3 className="leading-tight text-lg font-bold">
                    {elem.title}
                  </h3>

                  <p className="mt-2 leading-tight text-xs font-semibold text-gray-600">
                    {elem.details}
                  </p>
                </div>

                <div className="flex gap-2 w-full">
                  <button
                    onClick={() => editNote(id)}
                    className="w-1/2 cursor-pointer active:scale-95 bg-blue-500 py-1 text-xs rounded font-bold text-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteNote(id)}
                    className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;

// import { useState } from "react";

// const Form = () => {
//   const [title, setTitle] = useState("");
//   const [name, setName] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (title.trim() === "") {
//       return;
//     }
//     setName(title);

//     setTitle("");
//   };
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//         <button type="submit">Submit</button>
//       </form>
//       <h1>welcome {name || "Guest User"} </h1>
//     </div>
//   );
// };

// export default Form;

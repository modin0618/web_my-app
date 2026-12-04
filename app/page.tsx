// import UserProfileCard from "./Components/UserProfileCard";
// import Counter from "./Components/Counter";

// export default function Home() {
//   return (
//     <div>
//       <UserProfileCard
//         name="Kristal"
//         job="Дизайнер"
//         description="Создаёт красивые интерфейсы"
//       />
//       <Counter />
//     </div>
//   );
// }

"use client";

import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("Модин");
  const [inputName, setInputName] = useState("");

  function changeName() {
    if (inputName.trim() !== "") {
      setName(inputName);
      setInputName("");
    }
  }

  return (
    <main>
      <h1>Имя: {name}</h1>

      <input
        value={inputName}
        onChange={(event) => setInputName(event.target.value)}
        placeholder="Введите имя"
      />

      <button onClick={changeName}>Поменять имя</button>
    </main>
  );
}
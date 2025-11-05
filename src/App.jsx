import React, { useState } from 'react';

const App = () => {
  const [inputM, setInputM] = useState('');
  const [mess, setMess] = useState("Ma'lumot kiritilmadi");

  function inputSanash(e) {
    const inputM = e.target.value;
    setInputM(inputM);

    const soni = inputM.length;

    if (soni === 0) {
      setMess("Ma'lumot kiritilmadi ❌");
    } else if (soni < 5) {
      setMess(`${soni} ta ma'lumot kiritildi — 5 tadan kam ❗`);
    } else if (soni === 5) {
      setMess("5 ta ma'lumot kiritildi ✅");
    } else {
      setMess(`${soni} ta ma'lumot kiritildi`)
    }
  }
  const clear=(e)=> {
    e.preventDefault()
    setInputM('')
    setMess("Ma'lumot kiritilmadi");
  }

  return (
    <div className='container'>
      <form onSubmit={clear}>
      <input
        type="text"
        value={inputM}
        onChange={inputSanash}
        placeholder="Input message"
      />
      <button>Clear</button>
      <p
        style={{
          color:
            mess.includes("✅") ? "green" : mess.includes("❗") ? "orange" : "red",
        }}
      >
        {mess}
      </p>
      </form>
    </div>
  );
};

export default App;

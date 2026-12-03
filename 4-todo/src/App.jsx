import React, { useState } from "react";
import "./App.css";
import Header from "./Componets/Headers";
// import PasteArea from "./Componets/PasteArea";

const App = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const [editText, setEditText] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // const handleInput = (e) => {
  //   setText(e.target.value);
  // };

  const handleAdd = () => {
    setTodos([...todos, text]);
    setText("");
  };

  const handleDelete = (index) => {
    const newTodos = todos.filter((todo, i) => index !== i);

    setTodos(newTodos);
  };

  const handleEditStart = (index) => {
    setEditIndex(index);

    setEditText(todos[index]);
  };

  const handleEditSave = () => {
    const newTodos = todos.map((todo, index) =>
      index === editIndex ? editText : todo,
    );

    setTodos(newTodos);

    setEditIndex(null);
    // setEditText("");
  };

  return (
    <div>
      {/* <div>
        <h1>無限todoList編 下弦の参</h1>

        <div>
          <input
            placeholder="ここに文字を入力してください"
            onChange={handleInput}
            value={text}
          />

          <button onClick={handleAdd}>追加</button>
        </div>
      </div> */}
      <Header text={text} handleAdd={handleAdd} setText={setText} todos={todos} setTodos={setTodos} setEditIndex={setEditIndex}setEditText={setEditText}/>
      {/* <PasteArea editIndex={editIndex} editText={editText}  handleEditSave={handleEditSave} handleAdd={handleAdd}/> */}

      <div>
        <ul>
          {todos.map((todo, index) => {
            return (
              <li key={index}>
                {editIndex === index ? (
                  <>
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />

                    <button onClick={handleEditSave}>保存</button>
                  </>
                ) : (
                  <>
                    {todo}

                    <button onClick={() => handleDelete(index)}>削除</button>
                    <button>独裁スイッチ</button>

                    <button onClick={() => handleEditStart(index)}>編集</button>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default App;

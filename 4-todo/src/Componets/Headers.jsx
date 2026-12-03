const Header = ({ text, handleAdd,setText}) => {

  const handleInput = (e) => {
    setText(e.target.value);
  };

  return (
    <div>
      <h1>無限todoList編 下弦の参</h1>

      <div>
        <input
          placeholder="ここに文字を入力してください"
          onChange={handleInput}
          value={text}
        />

        <button onClick={handleAdd}>追加</button>
      </div>
    </div>
  );
};

export default Header;

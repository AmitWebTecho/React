import { useState } from "react";

export default function App() {
  const [initialFriends, setInitialFriends] = useState([]);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);
  //console.log(selectedFriend);

  function handelShowAddFriend() {
    setShowAddFriend(!showAddFriend);
  }

  function handelShowSplitBill(id) {
    if (selectedFriend?.id === id) setSelectedFriend(null); //Here we are using option chaining beacuse selectedFriend default value is null
    setShowAddFriend(false);
  }

  function handelSplitBill(value) {
    console.log(value);
    setInitialFriends((frineds) =>
      frineds.map((friend) =>
        friend?.id === selectedFriend?.id
          ? { ...friend, balance: Number(friend.balance) + value }
          : friend
      )
    );
  }

  return (
    <div className="app">
      <div className="sidebar">
        <FrinedsList
          initialFriends={initialFriends}
          setSelectedFriend={setSelectedFriend}
          selectedFriend={selectedFriend}
          handelShowSplitBill={handelShowSplitBill}
        />
        {showAddFriend && (
          <FormAddFriend
            setInitialFriends={setInitialFriends}
            setShowAddFriend={setShowAddFriend}
          />
        )}
        <Button handler={handelShowAddFriend}>
          {showAddFriend ? "Close" : "Add Friend"}
        </Button>
      </div>
      {selectedFriend && (
        <FormSplitBill
          selectedFriend={selectedFriend}
          handelSplitBill={handelSplitBill}
          key={selectedFriend?.id}
        />
      )}
    </div>
  );
}

function FrinedsList({
  initialFriends,
  setSelectedFriend,
  selectedFriend,
  handelShowSplitBill,
}) {
  return (
    <ul>
      {initialFriends.map((friend) => (
        <Friend
          friend={friend}
          setSelectedFriend={setSelectedFriend}
          selectedFriend={selectedFriend}
          handelShowSplitBill={handelShowSplitBill}
          key={friend.id}
        />
      ))}
    </ul>
  );
}
function Friend({
  friend,
  setSelectedFriend,
  selectedFriend,
  handelShowSplitBill,
}) {
  function handelSelectFriend() {
    setSelectedFriend(friend);
    handelShowSplitBill(friend.id);
  }
  const oweMsg =
    friend.balance === 0
      ? `You and ${friend.name} are even`
      : friend.balance > 0
      ? `${friend.name} owes you ${friend.balance}€`
      : `You owe ${friend.name} ${Math.abs(friend.balance)}€`;
  return (
    <li className={friend.id === selectedFriend?.id ? "selected" : ""}>
      <img src={friend.image} alt={friend.name}></img>
      <h3>{friend.name}</h3>
      <p
        className={
          friend.balance > 0 ? "green" : friend.balance === 0 ? "" : "red"
        }
      >
        {oweMsg}
      </p>
      <Button handler={handelSelectFriend}>
        {friend.id === selectedFriend?.id ? "Close" : "Select"}
      </Button>
    </li>
  );
}
function FormAddFriend({ setInitialFriends, setShowAddFriend }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !image) return false;

    const id = crypto.randomUUID();
    const newFriend = {
      id,
      name,
      image: `${image}?=${id}`,
      balance: 0,
    };
    setInitialFriends((initialFriends) => [...initialFriends, newFriend]);
    setShowAddFriend(false);
    setName("");
    setImage("https://i.pravatar.cc/48");
  }
  return (
    <form className="form-add-friend" onSubmit={handleSubmit}>
      <InputText inputValue={name} setValue={setName}>
        🫂 Friend Name
      </InputText>
      <InputText inputValue={image} setValue={setImage}>
        🖼️ Friend Image
      </InputText>
      <Button>Submit</Button>
    </form>
  );
}

function FormSplitBill({ selectedFriend, handelSplitBill }) {
  const [bill, setBill] = useState("");
  const [yourExpense, setYourExpense] = useState("");
  const [payBy, setPayBy] = useState("me");

  const frinedExpense = bill ? Number(bill) - Number(yourExpense) : "";

  function handelSubmit(e) {
    e.preventDefault();
    if (!bill || !yourExpense) return false;
    handelSplitBill(payBy === "me" ? frinedExpense : -yourExpense);
  }
  function handelLimit(value) {
    if (Number(value) > bill) return false;
    setYourExpense(Number(value));
  }
  function handelBill(value) {
    setBill(Number(value));
  }
  return (
    <form className="form-split-bill" onSubmit={handelSubmit}>
      <h2>Split bill with {selectedFriend.name}</h2>
      <InputText inputValue={bill} setValue={handelBill}>
        💰 Bill Value
      </InputText>

      <InputText inputValue={yourExpense} setValue={handelLimit}>
        🕴️ Your expense
      </InputText>

      <label>🧑‍🤝‍🧑 {selectedFriend.name}'s expense</label>
      <input type="text" disabled value={frinedExpense} />

      <label>🤑 Who is paying the bill</label>
      <select value={payBy} onChange={(e) => setPayBy(e.target.value)}>
        <option value="me">You</option>
        <option value="frined">{selectedFriend.name}</option>
      </select>
      <Button handler={handelSplitBill}>Split bill</Button>
    </form>
  );
}

function InputText({ children, inputValue, setValue }) {
  return (
    <>
      <label>{children}</label>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setValue(e.target.value)}
      />
    </>
  );
}
function Button({ children, handler }) {
  return (
    <button className="button" onClick={handler}>
      {children}
    </button>
  );
}

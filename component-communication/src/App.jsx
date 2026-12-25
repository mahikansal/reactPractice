function ProductCard({name, price}) {
  return (
    <>
      <h2>{name}</h2>
      <p>Rs.{price}</p>
    </>
  )
}

function Child({onMessage}) {
  return (
    <button onClick={onMessage}>
      Send Message
    </button>
  )
}

function ChildI({onSend}) {
  return (
    <button onClick={() => onSend(101)}>
      Send ID
    </button>
  )
}

function App() {

  function showMessage() {
    alert("Message received")
  }

  function received(id) {
    console.log("Received ID: ", id);
  }

  return (
    <>
      <ProductCard name="Wireless Headphones" price={1499} />

      <Child onMessage={showMessage} />

      <ChildI onSend={received} />
    </>
  )
}

export default App
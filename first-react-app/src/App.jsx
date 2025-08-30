import "./App.css";
import Chicken from "./Chicken";
import Greeter from "./Greeter";
import ListPicker from "./ListPicker";
import Die from "./Die";
import DoubleDice from "./DoubleDice";
import Heading from "./Heading";
import ColorList from "./ColorList";
import Slots from "./Slots"
import ShoppingList from "./ShoppingList";
import PropertyList from "./PropertyList";
import Clicker from "./Clicker";
import Form from "./Form"
import Clicker2 from "./Clicker2";
import Counter from "./Counter";
import ToggleCounter from "./ToggleCounter";
import Toggler from "./Toggler";
import ColorBoxGrid from "./ColorBoxGrid";

const colors = [
  "#E53935",
  "#E91E63",
  "#9C27B0",
  "#673AB7",
  "#3F51B5",
  "#2196F3",
  "#03A9F4",
  "#00BCD4",
  "#009688",
  "#4CAF50",
  "#8BC34A",
  "#CDDC39",
  "#FFEB3B",
  "#FFC107",
  "#FF9800",
  "#FF5722",
];

// const properties = [
//   { id: 129031, name: "Desert Yurt", rating: 4.9, price: 150 },
//   { id: 129331, name: "Lone Mountain Cabin", rating: 4.8, price: 250 },
//   { id: 129032, name: "Cactus Retreat", rating: 4.75, price: 300 },
//   { id: 129033, name: "Redwood Treehouse Escape", rating: 4.9, price: 120 },
//   { id: 129034, name: "Oceanview Condo", rating: 4.7, price: 140 },
//   { id: 129035, name: "Gold Miner Campground", rating: 4.69, price: 96 },
// ]

// const data = [
//   { id: 1, item: "eggs", quantity: 12, completed: false },
//   { id: 2, item: "milk", quantity: 1, completed: true },
//   { id: 3, item: "chicken breasts", quantity: 4, completed: false },
//   { id: 4, item: "carrots", quantity: 6, completed: true },
// ]

function App() {
  return (
    <div>
      <ColorBoxGrid colors={colors} />
      {/* <ToggleCounter /> */}
      {/* <Toggler /> */}
      {/* <Counter /> */}
      {/* <Clicker2 message="HI!!!!" buttonText="Please Click Me" />
      <Clicker2 message="Please Stop Clicking Me!" buttonText="do not click" /> */}
      {/* <Clicker />
      <Form /> */}
      {/* <PropertyList properties = {properties} /> */}
      {/* <ShoppingList items={data} /> */}
      {/* <Slots val1= "a" val2="a" val3="a"/>
      <Slots val1= "a" val2="b" val3="a" /> */}
      {/* <Heading color="magenta" text="welcome!" fontSize="20px" />
      <Heading color="teal" text="blah" fontSize="48px" />

      <DoubleDice />
      <DoubleDice />
      <DoubleDice />

      <ColorList colors={["red", "pink", "purple", "teal"]} />
      <ColorList colors={["olive", "orangered", "slategrey"]} /> */}
      {/* <ListPicker values={[1, 2, 3]} />
      <ListPicker values={["a", "b", "c"]} />
      <Greeter person="Bill" from="Colt" />
      <Greeter person="Ted" />
      <Greeter from="Elton" />
      <Die numSides={20} />
      <Die />
      <Die numSides={10} /> 
      <Chicken />
      <Chicken />
      <Chicken />*/}
    </div>
  );
}

export default App;
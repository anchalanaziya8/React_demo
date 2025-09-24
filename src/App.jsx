import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";
function App(){
  return(
    <>
      <h1>React Demonstration</h1>
      <p>This is a simple React application.</p>
      <Header></Header>
      <hr />
      <Footer />
      <hr />
      <Food  />
    </>
  );
}
export default App;
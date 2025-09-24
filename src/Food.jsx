function Food(){
    const food1="Pizza";
    const food2="ice";
    const food3="dosa";

    return(
        <>
          <h2>Food Menu</h2>
          <ul>
              <li>Biryani</li>
              <li>{food1}</li>
              <li>{food2.toUpperCase()}</li>
              <li>{food3.toUpperCase()}</li>
          </ul>
        </>
    );
}
export default Food;
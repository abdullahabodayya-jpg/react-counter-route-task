import { useState } from "react";

function Counter(props){

return(
    <div>
        <button onClick={props.increment}>+</button>
        <button onClick={props.decrement}>-</button>

    </div>

    

);
}

export default Counter;
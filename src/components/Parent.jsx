import { useState } from "react";
import Child from "./Child";

function Parent() {

    const [name1, setName1] = useState("Ahmad");
    const [name2, setName2] = useState("Batoul");
    const [name3, setName3] = useState("Ali");
    
    function changeName(){
        setName1("Mohammed");
    }
    return (
        <div>
            <h1>Parent Component</h1>
            <Child name1={name1}
                    name2={name2}
                    name3={name3}
                    onChangeName={changeName} />
        </div>
    );
}


export default Parent;
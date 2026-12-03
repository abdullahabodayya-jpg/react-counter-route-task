function Child(props){
    return(
        <div>
        <h2>{props.name1}</h2>
        <h2>{props.name2}</h2>
        <h2>{props.name3}</h2>

        <button onClick={props.onChangeName}>Change Name</button>
        
        </div>
    );
}

export default Child;
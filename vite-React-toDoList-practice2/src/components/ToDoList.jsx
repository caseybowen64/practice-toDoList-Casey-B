//Hard code a todo list to display a few tasks as a bulletted list

function ToDo(){
    return (
        <div>
            <ol className = "list">
                <li className = "list-item">Make Coffee</li>
                <li className = "list-item">Get Dressed</li>
                <li className = "list-item">Walk the Cat</li>
            </ol>
        </div>
    )
}

export default ToDo;
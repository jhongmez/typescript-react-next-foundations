"use client"

const title = "Type functions";

type ButtonProps = {
    onClick: () => void;
}

function Button({ onClick }: ButtonProps) {
    return (
        <button onClick={onClick}>{ title }</button>
    )
}

function TypeFunctions() {
    return (
        <Button onClick={ () => {
            alert('Hola')
        }} />
    )
}

export default TypeFunctions
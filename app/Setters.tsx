"use client"

import { Dispatch, SetStateAction, useState } from "react";

const title = "Setters";

type ButtonProps = {
    setCount: Dispatch<SetStateAction<number>>
}

function Button({setCount}: ButtonProps) {
    return <button onClick={ () => setCount(10)}>{ title }</button>
}

function Setters() {
    const [count, setCount] = useState(0);

    return (
        <>
            <Button setCount={setCount}/>
            <span>{count}</span>
        </>
    )
}

export default Setters
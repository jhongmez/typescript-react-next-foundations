import React, { JSX } from "react";

const title = "ReactNode";

type ButtonProps = {
    children: React.ReactNode; // string | number | BigInt
    // children: JSX.Element[] | string;
}

function Button({ children }: ButtonProps) {
    return <button>{ title }</button>
}

function ReactNode() {
    return (
        <Button>
            <div>ReactNode</div>
            <div>JSX Element</div>
        </Button>
    )
}

export default ReactNode
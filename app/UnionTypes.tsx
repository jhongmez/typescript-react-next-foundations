type Color = "red" | "blue" | "yellow" | "green";

type ButtonProps = {
    text: string,
    color?: Color,
    backgroundColor?: Color,
}

const Button = ({ text }: ButtonProps) => (
    <button>{ text }</button>
)

function UnionTypes() {
    return (
        <div>
            <Button text="Union Types" backgroundColor="red" />
        </div>
    )
}

export default UnionTypes;
const title = "Record Type";

type ButtonProps = {
    userAges: Record<"Alice" | "Bob" | "Cartman", number>
}

function Button({ }: ButtonProps) {
    return (
        <button>{ title }</button>
    )
}

function RecordType() {
    return (
        <Button userAges={{
            Alice: 20,
            Bob: 40,
            Cartman: 10
        }} />
    )
}

export default RecordType
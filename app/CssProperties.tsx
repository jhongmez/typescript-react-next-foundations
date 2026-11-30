type CssProps = {
    style: React.CSSProperties
}

function Button({ style }: CssProps) {
    return <button style={style}>
        CSS Properties
    </button>
}

function CSSProperties() {
    return (
        <Button style={{
            backgroundColor: "yellow",
            color: "black"
        }}/>
    );
}

export default CSSProperties;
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
            color: "black",
            padding: "20px 40px"
        }}/>
    );
}

export default CSSProperties;
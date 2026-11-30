type ButtonProps = {
    padding: [number, number, number?];
}

const Button = ({ }: ButtonProps) => (
    <button>Arrays</button>
)

function Arrays() {
    return (
        <div>
            <Button padding={[22, 40]}/>
        </div>
    );
}

export default Arrays;
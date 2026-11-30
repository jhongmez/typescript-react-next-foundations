import React from "react";

type ButtonProps = {
	text: string,
	subtitle?: string,
	color?: string
}

function Button({text}: ButtonProps) {
	return (
		<button>{ text }</button>
	)
}

// * Forma convencional
// const Button = ( { text }: ButtonProps ) => {
// 	return <button>{ text }</button>
// }

// * Forma antigua y poco usada
// const Button: React.FC = ({ text, subtitle, color }) => {
// 	return <button></button>
// }

function TypeProps() {
	return (
		<>
			<Button text="Tipado de Props" />
		</>
	)
}

export default TypeProps;
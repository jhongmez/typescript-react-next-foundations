import Arrays from "./Arrays";
import TypeProps from "./TypeProps";
import UnionTypes from "./UnionTypes";

const title = 'Fundamentos de React con TypeScript'

function Page() {
  return ( 
    <>
      <h1>{title}</h1>
      <TypeProps />
      <br />
      <UnionTypes />
      <br />
      <Arrays />
    </>
  );
}

export default Page;
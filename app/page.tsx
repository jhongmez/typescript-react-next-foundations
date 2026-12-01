import Arrays from "./Arrays";
import CSSProperties from "./CssProperties";
import RecordType from "./RecordType";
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
      <br />
      <CSSProperties />
      <br />
      <RecordType />
    </>
  );
}

export default Page;
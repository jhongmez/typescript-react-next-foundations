import Arrays from "./Arrays";
import CSSProperties from "./CssProperties";
import ReactNode from "./ReactNode";
import RecordType from "./RecordType";
import Setters from "./Setters";
import TypeFunctions from "./TypeFunctions";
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
      <br />
      <TypeFunctions />
      <br />
      <ReactNode />
      <br />
      <Setters />
    </>
  );
}

export default Page;
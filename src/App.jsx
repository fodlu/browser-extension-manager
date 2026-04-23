import { useState } from "react"
import Header from "./components/Header";
import Extensions from "./components/Extensions";

export default function App() {
  const [dark, setDark] = useState(true);
  return (
    <div className={dark ? "container" : "container light"}>
      <Header dark={dark} setDark={setDark} />
      <Extensions />
    </div>
  )
}

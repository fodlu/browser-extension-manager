import { useState } from "react"

function Switch({item, onToggle}) {
  const [active, setActive] = useState(item.isActive);
  return (
    <div className="switch" onClick={()=>{
      setActive(!active);
      onToggle(item.name)
      }} >
      {(active) ?
        <div className="true case"></div>
        :
        <div className="false case"></div>
      }
    </div>
  )
}

export default Switch

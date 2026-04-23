import Switch from "./Switch"

function Extension({item, onToggle, onDelete}) {
  return (
    <div className="extension">
        <div className="details">
            <img src={item.logo} alt={item.name} />
            <div>
                <p>{item.name}</p>
                <p>{item.description}</p>
            </div>
        </div>
        <div className="control">
            <button onClick={onDelete}>Remove</button>
            <Switch item={item} onToggle={onToggle}/>
        </div>
    </div>
  )
}

export default Extension

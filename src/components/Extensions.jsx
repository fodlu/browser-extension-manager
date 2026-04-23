import { useState } from 'react';
import data from '../../public/assets/data.json'
import Extension from './Extension'

function Extensions() {
const toogle = ['All', 'Active', 'Inactive'];
const [items, setItems] = useState(data);
const [active, setActive] = useState(0);
const [filter, setFilter] = useState('All')

const filterItem =  items.filter(item => {
    if(filter === "Active") return item.isActive;
    if(filter === "Inactive") return !item.isActive;
    return true
})

const toggleActive = (name) => {
    setItems(prev =>
        prev.map(item=>
            item.name === name
            ?
            {...item, isActive: !item.isActive}
            :
            item)
        )
}

const deleteItem = (name) => {
    setItems((prev) => prev.filter((item => item.name !== name)));
};

  return (
    <div className="extensions">
        <div className="head">
            <p>Extensions List</p>
            <div className="toggles">
                {toogle.map((item, index)=> <button onClick={()=> {
                    setActive(index);
                    setFilter(item)
                    }}
                    className={index === active ? 'active' : ''} key={index}>{item}</button>)}
            </div>
        </div>

        <div className="extension-list">
            {filterItem.map((item) =>
            <Extension
                item={item}
                key={item.name}
                onToggle={()=> toggleActive(item.name)}
                onDelete={()=> deleteItem(item.name)}
            />)}
        </div>
    </div>
  )
}

export default Extensions

import { useState } from 'react';



function Featuredcard({ title, description }) {

    
   
    const [showList, setShowList] = useState(false);
    return (
        <div>
            <p>{title}</p>
            <p>{description}</p>
            {showList && (
                <p>{title} list is visible</p>
            )}
            <button onClick={() => setShowList(!showList)}>{showList ? `Hide ${title}` : `Show ${title}`}</button>
        </div>
    )
}

export default Featuredcard;
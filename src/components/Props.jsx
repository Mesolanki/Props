import React from 'react'
import Child from './PropsChild'
const Props = ({}) => {
    return (
        <div>
            <div style={{ padding: '20px', border: '2px solid gray' }}>
                <h2>Parent Component</h2>
                <p>Initial Value: 0</p>
                <Child initialCount={5} />
            </div>
        </div>
    )
}

export default Props

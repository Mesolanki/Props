import React from 'react'
import { useState } from 'react'

const PropsChild = ({ initialCount }) => {
    const [count, setCount] = useState(initialCount);
    return (
        <div>
            <div style={{ marginTop: '10px', padding: '10px', border: '1px dashed blue' }}>
                <h3>Child Component</h3>
                <p>Current Local State: <strong>{count}</strong></p>

                <button onClick={() => setCount(count + 1)}>
                    Increment Local State
                </button>

                <button onClick={() => setCount(count == 0 ? initialCount : count - 1)}>
                    Reset to Prop Value
                </button>
            </div>
        </div>
    )
}

export default PropsChild

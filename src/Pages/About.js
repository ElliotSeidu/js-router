import { useState } from "react"
import { Navigate } from "react-router-dom"

function About(){
    const [user, setUser] = useState("mario")

    if (!user){
        return <Navigate to="/" replace={true} />
    }

    return (
        <div>
            <h2>About Us</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus dolorum vitae animi qui cum aspernatur. Reprehenderit magni modi veniam perspiciatis?</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat ipsam sunt cumque ullam, delectus voluptas, repudiandae tempore necessitatibus incidunt, perferendis doloribus excepturi odit nostrum sint.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae, possimus quam? Facere provident asperiores nulla ad nisi, dignissimos dicta voluptate? Quos eveniet aspernatur debitis similique necessitatibus dolorum voluptatum eius quo?</p>

            <button onClick={() => setUser(null)}>Logout</button>
        </div>
    )
}

export default About
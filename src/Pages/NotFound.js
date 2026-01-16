import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div>
            <h2>NotFound</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis at, ipsum totam exercitationem inventore aliquid atque quibusdam ipsa sapiente optio.</p>

            <p>Go to the <Link to="/">Homepage</Link>.</p>
        </div>
    )
}

import { Link } from "react-router-dom";

export default function Menu() {

    return (
        <>
            <div className="w-screen flex h-15 justify-center items-center">
                <div className="w-[70%] bg-black/60 rounded-3xl p-2 fixed flex justify-center">
                    <nav className="flex gap-5">
                        <Link to='/'>
                            Home
                        </Link>

                        <Link to='/aboutUs'>
                            About Us
                        </Link>
                    </nav>
                </div>
            </div>
        </>
    )


}
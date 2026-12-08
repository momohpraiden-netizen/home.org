import Navbar from "./components/navbar";
import { Outlet } from "react-router-dom";

export function layout() {
    return(
        <>
        <Navbar />
        <main>
            <outlet />
        </main>
        </>
    )
}
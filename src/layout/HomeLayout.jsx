import { Outlet } from "react-router-dom";
import Navber from "../components/Navber";


const HomeLayout = () => {
    return (
        <div>
            <Navber></Navber>
            <Outlet></Outlet>
        </div>
    );
};

export default HomeLayout;
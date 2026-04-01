import Banner from "../components/Banner";
import HouseCart from "../components/HouseCart";
import MessageVideo from "../components/MessageVideo";
import Partner from "../components/Partner";


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Partner></Partner>
            <HouseCart></HouseCart>
            <MessageVideo></MessageVideo>
        </div>
    );
};

export default Home;
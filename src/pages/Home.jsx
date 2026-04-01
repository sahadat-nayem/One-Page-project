import Banner from "../components/Banner";
import Contact from "../components/Contact";
import Form from "../components/Form";
import Homeowner from "../components/Homeowner";
import HouseCart from "../components/HouseCart";
import MessageVideo from "../components/MessageVideo";
import Opportunities from "../components/Opportunities";
import Partner from "../components/Partner";
import Pater from "../components/Pater";
import TrustedPartner from "../components/TrustedPartner";


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Partner></Partner>
            <HouseCart></HouseCart>
            <MessageVideo></MessageVideo>
            <Opportunities></Opportunities>
            <Pater></Pater>
            <TrustedPartner></TrustedPartner>
            <Form></Form>   
            <Homeowner></Homeowner> 
            <Contact></Contact>
        </div>
    );
};

export default Home;
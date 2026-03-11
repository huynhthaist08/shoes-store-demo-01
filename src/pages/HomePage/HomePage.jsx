import React from "react";
import CarouselBanner from "./Carousel";
import About from "./About";
import OutStanding from "./OutStanding";

const HomePage = () => {
    return (
        <div>
            <CarouselBanner />
            <OutStanding />
            <About />
        </div>
    );
};

export default HomePage;

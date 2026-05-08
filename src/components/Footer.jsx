import { Link } from "react-router-dom";

const Footer = () => {
    return (
        // Changed to a dark color to match your image
        <footer className="bg-gray-300 text-white relative ">

            {/* Wavy Top Shape */}
            <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] hidden lg:block" >
                <svg
                    className="relative w-full h-20 origin-center scale-x-[3.0]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1440 100"
                >
                    <path
                        fill="#000000"
                        fillOpacity={.89}
                        d="M0,64L60,58.7C120,53,240,43,360,48C480,53,600,75,720,80C840,85,960,75,1080,64C1200,53,1320,43,1380,37.3L1440,32L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
                    />
                </svg>
            </div>


            {/* Main Content Container (Kept centered) */}
            <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center gap-8 pt-10 pb-5 px-4">
                {/* Logo Section */}
                <div className="flex flex-col gap-4 mt-5">
                    <img src="/l1.1.png" alt="Logo" className="w-full lg:w-70 max-w-xs" />
                </div>

                {/* Quick Links Section */}
                <div className="text-center text-gray-800 flex flex-col justify-center items-center gap-1">
                    <p className="italic">"Designing Growth, One Pixel at a Time"</p>
                    <p className="italic">And Turning Clicks Into Customers"</p>
                    <p className="mt-4">&copy; {new Date().getFullYear()} growthforge. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
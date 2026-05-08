// components/MainPageLayout.jsx

const MainPageLayout = ({ children }) => {
    return (
        /* pt-24: Pushes content down on mobile to clear the Navbar.
           lg:pt-28: Adds a bit more breathing room on desktop.
           min-h-screen: Ensures the white background covers the whole page.
        */
        <div className="pt-24 lg:pt-28 min-h-screen bg-white">
            {children} 
        </div>
    );
};

export default MainPageLayout;
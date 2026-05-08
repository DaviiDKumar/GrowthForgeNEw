// mainPages/ServicesPageLayout.jsx
import { Outlet } from 'react-router-dom';

const ServicePageLayout = () => {
    return (
      
        <div >            
            <Outlet />
        </div>
    );
};

export default ServicePageLayout;
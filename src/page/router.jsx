import React from 'react';
import PropTypes from 'prop-types';
import HomePage from './Home'; // Ensure this matches your filename: Home.jsx or HomePage.jsx

const RouterPage = (props) => {
    // Directly render the HomePage passing down page props and hooks
    return (
        <div style={{ width: '100%' }}>
            <HomePage {...props} />
        </div>
    );
};

RouterPage.propTypes = {
    pageInfo: PropTypes.object
};

export default RouterPage;
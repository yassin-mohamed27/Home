import React from 'react';

const Home = () => {
    return (
        <div className="text-center text-white" style={{ backgroundColor: '#1abc9c', padding: '100px 20px' }}>
            <img src="/src/assets/avataaars (1).png" alt="" />
            <h1 className="display-4 fw-bold">START FRAMEWORK</h1>
            <div className="d-flex align-items-center justify-content-center mb-5">
                <div className="bg-white rounded" style={{ width: '80px', height: '4px' }}></div>
                <i className="fas fa-star mx-3"></i>
                <div className="bg-white rounded" style={{ width: '80px', height: '4px' }}></div>
            </div>

            <p className="lead">Graphic Artist - Web Designer - Illustrator</p>
        </div>

    );
}

export default Home;

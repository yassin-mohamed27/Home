import React from 'react';

const Conatct = () => {
    return (
        <div>
            <section className="py-5">
                <div className="container py-5">

                    {/* Title */}
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">CONTACT SECTION</h2>
                        <div className="d-flex align-items-center justify-content-center mb-5">
                            <div className="bg-dark rounded" style={{ width: '80px', height: '4px' }}></div>
                            <i className="fas fa-star mx-3"></i>
                            <div className="bg-dark rounded" style={{ width: '80px', height: '4px' }}></div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <form>
                                <div className="mb-4">
                                    <input
                                        type="text"
                                        className="form-control border-0 border-bottom rounded-0"
                                        placeholder="userName"
                                    />
                                </div>

                                <div className="mb-4">
                                    <input
                                        type="number"
                                        className="form-control border-0 border-bottom rounded-0"
                                        placeholder="userAge"
                                    />
                                </div>

                                <div className="mb-4">
                                    <input
                                        type="email"
                                        className="form-control border-0 border-bottom rounded-0"
                                        placeholder="userEmail"
                                    />
                                </div>

                                <div className="mb-4">
                                    <input
                                        type="password"
                                        className="form-control border-0 border-bottom rounded-0"
                                        placeholder="userPassword"
                                    />
                                </div>

                                <button className="btn btn-success px-4">
                                    send Message
                                </button>
                            </form>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
}

export default Conatct;

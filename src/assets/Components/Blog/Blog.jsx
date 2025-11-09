'use client'
import React, { useState } from 'react'
import './blog.css'

const Blog = () => {
    const allBlogs = [
        // Burada sənin mövcud bütün blog card-larının məlumatlarını saxlayırıq:
        {
            section: (
                <div className="blogs">
                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-2-768x512.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Watch the Magical New Trailer for A Wrinkle in Time</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-30-768x535.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>This Many People Were Injured Making a Selfie</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-1-768x1024.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Never Buy A Boring Coat</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-12-1024x1024.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>2016, a Year In Musical Monstrosities</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-3-768x768.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Cook Like a True Sicilian!</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-13-768x768.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Best Things to Wear for a Job Interview</h1>
                    </div>


                </div>
            )
        },
        {
            section: (
                <div className="blogs">
                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-18-768x768.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Watch the Magical New Trailer for A Wrinkle in Time</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-30-768x535.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>This Many People Were Injured Making a Selfie</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-17-768x768.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Never Buy A Boring Coat</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-7-768x1152.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>2016, a Year In Musical Monstrosities</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-15-768x768.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Cook Like a True Sicilian!</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-6-768x768.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Best Things to Wear for a Job Interview</h1>
                    </div>


                </div>
            )
        },
        {
            section: (
                <div className="blogs">
                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-21-768x513.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Watch the Magical New Trailer for A Wrinkle in Time</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-5-768x768.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>This Many People Were Injured Making a Selfie</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-12-1024x1024.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Never Buy A Boring Coat</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-9-768x768.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>2016, a Year In Musical Monstrosities</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-3-768x768.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Cook Like a True Sicilian!</h1>
                    </div>

                    <div className="blogcontent">
                        <img src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2017/11/fashion-blog-13-768x768.jpg" alt="" />
                        <div className="admin-model">
                            <div className="admin">
                                <p>By</p>
                                <span>Admin</span>
                            </div>
                            <div className="model">
                                <p>In</p>
                                <span>Models</span>
                            </div>
                        </div>
                        <p>Posted February 28,2024</p>
                        <h1 className='magical'>Best Things to Wear for a Job Interview</h1>
                    </div>


                </div>
            )
        },
    ];

    const [page, setPage] = useState(0);

    return (
        <>
            {allBlogs[page].section}

            <div className="blog-pagination">
                {allBlogs.map((_, i) => (
                    <span
                        key={i}
                        onClick={() => setPage(i)}
                        className={`page-btn ${page === i ? 'active' : ''}`}
                    >
                        {i + 1}
                    </span>
                ))}
            </div>
        </>
    );
};

export default Blog;

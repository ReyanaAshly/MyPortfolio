const About =()=>{
    return (
        <section id="about" className="about">
            <div className="container">
                <h2 className="section-title">about.</h2>
                <p className="about-intro">
                    I'm a dedicated IT professional pursuing my Bachelor of Science in Information Technology
                    at Cebu Technological University. With a unique blend of technical expertise and business
                    acumen, I currently work as a Broker while developing my skills in technology. My goal is
                    to bridge the gap between technology and business, creating innovative solutions that drive
                    real-world impact.
                </p>

                <div className="about-details">
                    <div className="detail-card">
                        <h3><span className="detail-icon">🎓</span> Education</h3>
                        <div className="detail-item">
                            <strong>Degree:</strong>
                            <span>BSIT - Information Technology</span>
                        </div>
                        <div className="detail-item">
                            <strong>University:</strong>
                            <span>Cebu Technological University</span>
                        </div>
                        <div className="detail-item">
                            <strong>Status:</strong>
                            <span>Currently Enrolled</span>
                        </div>
                    </div>

                    <div className="detail-card">
                        <h3><span className="detail-icon">💼</span> Professional</h3>
                        <div className="detail-item">
                            <strong>Role:</strong>
                            <span>Broker</span>
                        </div>
                        <div className="detail-item">
                            <strong>Location:</strong>
                            <span>Danao, Cebu City</span>
                        </div>
                        <div className="detail-item">
                            <strong>Focus:</strong>
                            <span>Real Estate & Business</span>
                        </div>
                    </div>
                </div>

                <h3 style={{fontSize: '2rem', color: '#0f0f3d', marginBottom: '2rem', marginTop: '2rem'}}>Experience Timeline</h3>
                <div className="timeline">
                    <div className="timeline-item">
                        <div className="timeline-marker"></div>
                        <div className="timeline-content">
                            <h3>2020 - Present</h3>
                            <h4>Broker</h4>
                            <p>
                                Leveraging strong communication and analytical skills to connect clients with
                                opportunities. Building lasting relationships and facilitating successful transactions
                                in the real estate and business sectors. Developed expertise in market analysis,
                                negotiation, and client relationship management.
                            </p>
                        </div>
                    </div>

                    <div className="timeline-item">
                        <div className="timeline-marker"></div>
                        <div className="timeline-content">
                            <h3>2021 - Present</h3>
                            <h4>BSIT Student - Cebu Technological University</h4>
                            <p>
                                Pursuing comprehensive education in Information Technology, focusing on software
                                development, systems analysis, database management, and emerging technologies.
                                Actively engaged in projects that bridge theoretical knowledge with practical
                                applications. Maintaining strong academic performance while balancing professional work.
                            </p>
                        </div>
                    </div>

                    <div className="timeline-item">
                        <div className="timeline-marker"></div>
                        <div className="timeline-content">
                            <h3>Future Goals</h3>
                            <h4>Tech Innovation & Entrepreneurship</h4>
                            <p>
                                Combining IT expertise with business experience to create innovative solutions
                                in the PropTech space. Aspiring to develop technology-driven platforms that
                                revolutionize how real estate transactions are conducted and enhance client
                                experiences through automation and data analytics.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default About;
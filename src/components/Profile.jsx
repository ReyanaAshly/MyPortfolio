import ProfileImage from "../images/download.jpg";

const Profile =()=>{

    return (
        <section id="profile" className="hero">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1>Hello, I'm Reyana.</h1>
                        <h2 className="title">IT Professional & Broker</h2>
                        <p className="subtitle">based in Cebu City, Philippines</p>
                        <div className="btn-group">
                            <a href="#contact" className="btn-primary">Get In Touch</a>
                            <a href="#about" className="btn-secondary">Learn More</a>
                        </div>
                    </div>
                    <div className="hero-image">
                        <div className="image-placeholder">
                            <img src={ProfileImage} alt="Reyana" className="profile-img" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default Profile;

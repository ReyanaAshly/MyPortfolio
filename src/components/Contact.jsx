const Contact = () => {
   return (
       <section id="contact" className="contact">
           <div className="container">
               <h2 className="section-title">contact.</h2>
               <p className="contact-intro">
                   Let's connect! Whether you're interested in collaboration, have a project in mind,
                   or just want to say hello, I'd love to hear from you.
               </p>
               <div className="contact-grid">
                   <div className="contact-card">
                       <div className="contact-icon">📱</div>
                       <h3>Phone</h3>
                       <p><a href="tel:09763604219">09763604219</a></p>
                   </div>
                   <div className="contact-card">
                       <div className="contact-icon">✉️</div>
                       <h3>Email</h3>
                       <p><a href="mailto:reyanaashlycondor@gmail.com">reyanaashlycondor@gmail.com</a></p>
                   </div>
                   <div className="contact-card">
                       <div className="contact-icon">📍</div>
                       <h3>Address</h3>
                       <p>Danao, Cebu City</p>
                   </div>
               </div>
           </div>
       </section>
   );
}
export default Contact;
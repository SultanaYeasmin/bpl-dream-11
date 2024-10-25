

const Footer = () => {
    return (
        <div className="bg-black mt-[200px]">
            <div>
                <div className="flex justify-center pt-[200px] pb-16">
                    <img src="./../../../assets/logoFooter.png" alt="" />

                </div>
                <footer className="grid grid-cols-1 md:grid-cols-3 bg-black hp-10 container mx-auto justify-self-center pb-10">
                    <nav className="w-2/3">
                        <h6 className="text-[#FFFFFF]">About Us</h6>
                        <p className="text-white/60">We are a passionate team dedicated to providing the best services to our customers.</p>
                    </nav>
                    <nav>
                        <h6 className="text-[#FFFFFF]">Quick Links</h6>
                        <li><a className="link link-hover text-white/6hh0">Home</a></li>
                        <li>   <a className="link link-hover text-white/60">Services</a>   </li>
                        <li>    <a className="link link-hover text-white/60">About</a>           </li>
                      <li>     <a className="link link-hover text-white/60">Contact</a>              </li>
                       
                    </nav>

                    <form>
                        <h6 className="text-[#FFFFFF]">Subscribe</h6>
                        <fieldset className="form-control w-80">
                            <label className="label">
                                <span className="label-text text-white/60">Subscribe to our newsletter for the latest updates.</span>
                            </label>
                            <div className="join">
                                <input
                                    type="text"
                                    placeholder="Enter your email"
                                    className="input input-bordered join-item" />
                                <button className="btn btn-primary join-item">Subscribe</button>
                            </div>
                        </fieldset>
                    </form>
                </footer>
            </div>
            <hr />


        </div>
    );
};

export default Footer;

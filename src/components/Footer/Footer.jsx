import logoFooter from "./../../../assets/logoFooter.png" ;

const Footer = () => {
    return (
        <div className="bg-black mt-[200px]">
            <div>
                <div className="flex justify-center pt-[200px] pb-16">
                    <img src={logoFooter} alt="" />
                </div>
                <footer className="footer grid-flow-row lg:grid-flow-col bg-black p-10 container mx-auto pb-10">
                    <nav className="lg:w-[260px] px-10">
                        <h6 className="text-[#FFFFFF]">About Us</h6>
                        <p className="text-white/60 my-2 lg:w-[85%]">We are a passionate team dedicated to providing the best services to our customers.</p>
                    </nav>
                    <nav className="lg:w-[120px] px-10">
                        <h6 className="text-[#FFFFFF] lg:-indent-8">Quick Links</h6>
                        
                        <a className="link link-hover text-white/60 lg:list-item my-2">Home</a>
                        <a className="link link-hover text-white/60 lg:list-item mb-2">Services</a> 
                         <a className="link link-hover text-white/60 lg:list-item">About</a>    
                        <a className="link link-hover text-white/60 lg:list-item my-2">Contact</a>  
                       
                    </nav>

                    <form className="px-10" >
                        <h6 className="text-[#FFFFFF]">Subscribe</h6>
                        <fieldset className="form-control w-40">
                            <label className="label">
                                <span className="label-text text-white/60">Subscribe to our newsletter for the latest updates.</span>
                            </label>
                            <div className="join">
                                <input
                                    type="text"
                                    placeholder="Enter your email"
                                    className="input input-bordered join-item" />
                                <button className="btn text-black font-bold join-item bg-gradient-to-r from-yellow-500/50 to-pink-500/80 px-5">Subscribe</button>
                            </div>
                        </fieldset>
                    </form>
                </footer>
            </div>
            <hr />
            {/*  */}
            <p className="text-white/60 container mx-auto flex justify-center py-10 text-base"> ©{new Date().getFullYear()} Your Company All Rights Reserved.</p>


        </div>
    );
};

export default Footer;

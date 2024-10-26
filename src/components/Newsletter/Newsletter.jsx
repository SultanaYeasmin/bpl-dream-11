import './Newsletter.css';

const Newsletter = () => {
    return (
        <div className="relative container mx-auto">
            <div className="flex justify-center p-[88px] bg-btn h-[300px] absolute z-10 bottom-[850px] lg:bottom-[580px] w-full outline outline-1 outline-offset-8 outline-[#FFFFFF] ">
                <form className="">
                    <h6 className="text-black text-center font-bold">Subscribe to our Newsletter</h6>
                    <fieldset className="form-control w-80">
                        <label className="label">
                            <span className="label-text text-black/70 text-center">Get the latest updates and news right in your inbox!</span>
                        </label>
                        <div className="join gap-3">
                            <input
                                type="text"
                                placeholder="Enter your email"
                                className="input input-bordered" />
                            <button className="btn bg-gradient-to-r from-pink-500/50 to-yellow-500/80">Subscribe</button>
                        </div>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Newsletter;
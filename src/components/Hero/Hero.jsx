
import hero_section_image from '../../../assets/hero-section-image.jpg'
const Hero = () => {
    return (


        <>

            <div className="carousel w-full rounded-box relative">
                <div className="carousel-item  w-full">
                    <img className='w-full h-[70vh] object-cover ' src={hero_section_image} alt="" />
                </div>
                <div className='absolute inset-0 bg-black/50  flex items-center '>
                    <div className='px-6 max-w-xl font-news text-6xl font-bold italic text-base-100 mb-6'>
                        <h1>Welcome to our museam</h1>
                        <p className='text-lg text-primary-content italic '>Discover the weirdest and most useless inventions ever created.</p>
                        <button className='btn btn-secondary btn-lg text-white'>View Details</button>
                    </div>
                </div>
            </div>





        </>



    );
};

export default Hero;
import banner from '../assets/netflix_banner.jpg'

function Navbar() {
    return (
        <>
            <div className='px-30 py-5 bg-black text-white '>
                <div className='absolute inset-0 bg-cover bg-center opacity-30' style={{ backgroundImage: `url(${banner})` }}></div>
                <div className='relative'>
                    <div className='flex justify-between items-center'>
                        <div className='text-4xl font-bold text-red-600'>
                            NETFLIX
                        </div>
                        <div className='flex'>
                            <div>
                                <select className='pr-20 border p-1 mr-2 border-gray-500' name="" id="">
                                    <option className='text-black' value="English">English</option>
                                    <option className='text-black' value="Hindi">Hindi</option>
                                </select>
                            </div>
                            <button className='bg-red-600 px-5 py-1 rounded'>
                                Sign In
                            </button>
                        </div>
                    </div>
                    <div className='py-30 flex flex-col items-center'>
                        <div className='text-6xl font-bold w-150 text-center'>
                            Unlimited movies, TV shows and more
                        </div>
                        <div className='py-5 font-bold text-[18px]'>Starts at ₹149. Cancel at any time.</div>
                        <p>Ready to watch? Enter your email to create or restart your membership.</p>
                        <div className='py-5'>
                            <input className='border p-2 border-gray-500 pr-30 mr-5 rounded' type="text" placeholder='Email Address' />
                            <button className='bg-red-600 p-2 px-5 rounded font-bold'>Get Started</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar

export default function Office(){
    return (
        <section className="text-[var(--text-invert)] h-auto lg:h-screen w-full bg-[var(--accent)] flex flex-col lg:flex-row overflow-hidden ">
            <div className=" w-full lg:w-1/2 h-1/2 lg:h-full">
                    <div className="img-container h-full w-full overflow-auto flex reveal">
                        <img src="/office1.jpeg" alt="" className="object-cover"/>
                        <img src="/office2.jpeg" alt="" className="object-cover"/>
                    </div>
            </div>
            <div className="flex justify-center items-center flex-col gap-7 m-auto h-1/2 lg:h-full w-full lg:w-1/2 py-10 lg:py-0">
                <h1 className=" text-[20px] lg:text-[30px] font-bold w-[70%] reveal">
                    Therapy Office in Santa Monica, California
                </h1>
                <p className="text-[16px] lg:text-[20px] w-[70%]">
                    My Santa Monica office is a quiet, private space designed to feel calm and grounding from the moment you arrive. With natural light and a comfortable, uncluttered environment, the space supports reflection, regulation, and ease.
                </p>
                <p className="text-[16px] lg:text-[20px] w-[70%]">
                    In-person sessions are available at the Santa Monica office, with secure telehealth options for clients across California.
                </p>

                <div className="flex flex-col gap-2 bg-[var(--bg-soft)] text-black p-5 rounded-2xl reveal">
                    <p className="text-[16px] lg:text-[20px] font-medium">
                        Office Location:
                    </p>
                    <p className="text-[16px] lg:text-[20px]">
                        123th Street 45 W 
                    </p>
                    <p className="text-[16px] lg:text-[20px]">
                        Santa Monica, CA 90401
                    </p>
                </div>
            </div>
        </section>
    )
}
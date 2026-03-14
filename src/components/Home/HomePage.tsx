import { FiCalendar, FiClock, FiCreditCard, FiMapPin, FiMenu, FiPhoneCall, FiSearch, FiUsers, } from "react-icons/fi";

export const HomePage = () => {
    return (
        <div className="min-h-screen bg-slate-100">
            <div className="w-full bg-white">
                <div className="">
                    <header>
                        <div className="flex flex-col gap-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-32">
                            <div className="lg:block text-2xl font-bold tracking-wide text-[#1f2b6c] hidden">
                                MED<span className="text-[#159EEC]">DICAL</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-[#1f2b6c] sm:grid-cols-3 lg:flex lg:items-center lg:gap-8">
                                <div className="flex items-start gap-2">
                                    <FiPhoneCall className="mt-1 text-[#159EEC]" />
                                    <div>
                                        <p className="text-xs font-semibold uppercase">Emergency</p>
                                        <p className="text-xs text-[#159EEC] sm:text-sm">
                                            (237) 681-812-255
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2">
                                    <FiClock className="mt-1 text-[#159EEC]" />
                                    <div>
                                        <p className="text-xs font-semibold uppercase">Work Hour</p>
                                        <p className="text-xs text-[#159EEC] sm:text-sm">
                                            09:00 - 20:00 Everyday
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2">
                                    <FiMapPin className="mt-1 text-[#159EEC]" />
                                    <div>
                                        <p className="text-xs font-semibold uppercase">Location</p>
                                        <p className="text-xs text-[#159EEC] sm:text-sm">
                                            0123 Some Place
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between bg-[#1f2b6c] px-4 py-4 text-white sm:px-6 lg:px-32">
                            <div className="lg:hidden text-3xl font-bold tracking-wide text-[#BFD2F8] ">
                                MED<span className="text-white">DICAL</span>
                            </div>
                            <nav className="hidden gap-6 text-sm lg:flex lg:text-[15px] text[#FCFEFE] font-semibold ">
                                <span>Home</span>
                                <span>About us</span>
                                <span>Services</span>
                                <span>Doctors</span>
                                <span>News</span>
                                <span>Contact</span>
                            </nav>

                            <div className="flex items-center gap-4 lg:ml-auto">
                                <button className="text-lg">
                                    <FiSearch />
                                </button>

                                <button className="hidden rounded-full bg-[#BFD2F8] px-6 py-2 text-sm font-medium text-[#1f2b6c] lg:block">
                                    Appointment
                                </button>

                                <button className="text-2xl lg:hidden">
                                    <FiMenu />
                                </button>
                            </div>
                        </div>
                    </header>

                    <section className="flex flex-col lg:min-h-[550px] min-h-[291px] justify-between overflow-hidden lg:bg-[url(./src/assets/picrures/doctor_frame.png)] bg-[url(./src/assets/picrures/doctor_frame_mini.png)] bg-contain" >
                        <div className="z-10 grid items-center lg:translate-x-32 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-0">
                            <div className="order-2 py-4 text-center pt-16 lg:order-1 lg:py-20 lg:text-left">
                                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#159EEC] sm:text-sm">
                                    Caring for life
                                </p>

                                <h1 className="max-w-2xl text-3xl font-bold leading-tight text-[#1f2b6c] sm:text-4xl lg:text-6xl">
                                    Leading the Way
                                    <br />
                                    in Medical Excellence
                                </h1>

                                <button className="mt-6 rounded-full bg-[#BFD2F8] px-6 py-3 text-sm font-medium text-[#1f2b6c]">
                                    Our Services
                                </button>
                            </div>
                        </div>

                    </section>
                    <div className="z-10 px-4 pb-8 sm:px-6 lg:px-32 -translate-y-10 hidden lg:block">
                        <div className="grid gap-4 md:grid-cols-3 ">
                            <div className="flex items-center justify-between rounded bg-[#1f2b6c] px-5 py-4 text-white">
                                <span className="text-sm">Book an Appointment</span>
                                <FiCalendar className="text-[50px]" />
                            </div>

                            <div className="flex items-center justify-between rounded bg-[#BFD2F8] px-5 py-4 text-[#1f2b6c]">
                                <span className="text-sm">Book an Appointment</span>
                                <FiUsers className="text-[50px]" />
                            </div>

                            <div className="flex items-center justify-between rounded bg-[#159EEC] px-5 py-4 text-white">
                                <span className="text-sm">Book an Appointment</span>
                                <FiCreditCard className="text-[50px]" />
                            </div>
                        </div>
                    </div>
                    <section className="lg:px-44 py-12 text-center sm:px-6 px-8 lg:py-16">
                        <p className="mb-3 text-xs font-bold uppercase tracking -[0.2em] text-[#159EEC] sm:text-sm">
                            Welcome to Meddical
                        </p>
                        <h2 className="text-3xl font-bold text-bold text-[#1f2b6c] sm:text-4xl lg:text-5xl">
                            A Great Place to Receive Care
                        </h2>
                        <p className="mx-auto mt-5 max-w-2xl text-sm text-[#1f2b6c] sm:text-base">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque placerat scelerisque tortor ornare ornare. Convallis felis vitae tortor augue. Velit nascetur proin massa in. Consequat faucibus porttitor enim et.
                        </p>
                        <button className="mt-8 text-sm font-medium text-[#159EEC]">
                            Learn More
                        </button>
                    </section>


                </div>
            </div>
        </div>
    );
};
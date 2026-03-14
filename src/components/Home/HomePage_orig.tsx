import {FiCalendar,FiClock,FiCreditCard,FiMapPin,FiMenu,FiPhoneCall,FiSearch,FiUsers,} from "react-icons/fi";
import Frame from "../../assets/picrures/Frame.png";

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-100 lg:py-4">
      <div className="mx-auto w-full bg-white xl:max-w-7xl">
        <div className="mx-auto max-w-6xl">
          <header>
            <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
              <div className="text-2xl font-bold tracking-wide text-[#1f2b6c] sm:text-3xl">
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

            <div className="flex items-center justify-between bg-[#1f2b6c] px-4 py-4 text-white sm:px-6 lg:px-8">
              <nav className="hidden gap-6 text-sm lg:flex">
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

          <section className="relative overflow-hidden bg-[#f8fbff]">
            <div className="absolute left-0 top-0 h-24 w-24 rounded-br-full bg-[#cfe9fb] sm:h-32 sm:w-32 lg:h-56 lg:w-56" />
            <div className="absolute right-0 top-20 h-20 w-20 rounded-bl-full bg-[#cfe9fb] sm:h-24 sm:w-24 lg:h-32 lg:w-32" />
            <div className="absolute bottom-16 right-0 h-32 w-32 rounded-l-full bg-[#dfe8fb] sm:h-40 sm:w-40 lg:h-72 lg:w-72" />

            <div className="relative z-10 grid items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-0">
              <div className="order-2 py-4 text-center lg:order-1 lg:py-20 lg:text-left">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#159EEC] sm:text-sm">
                  Caring for life
                </p>

                <h1 className="max-w-xl text-3xl font-bold leading-tight text-[#1f2b6c] sm:text-4xl lg:text-6xl">
                  Leading the Way
                  <br />
                  in Medical Excellence
                </h1>

                <button className="mt-6 rounded-full bg-[#BFD2F8] px-6 py-3 text-sm font-medium text-[#1f2b6c]">
                  Our Services
                </button>
              </div>

              <div className="order-1 flex justify-center lg:order-2 lg:justify-end lg:self-end">
          
          э
              </div>
            </div>

            <div className="relative z-10 px-4 pb-8 sm:px-6 lg:px-8">
              <div className="grid gap-4 md:grid-cols-3 lg:-mt-8">
                <div className="flex items-center justify-between rounded bg-[#1f2b6c] px-5 py-4 text-white">
                  <span className="text-sm">Book an Appointment</span>
                  <FiCalendar className="text-2xl" />
                </div>

                <div className="flex items-center justify-between rounded bg-[#BFD2F8] px-5 py-4 text-[#1f2b6c]">
                  <span className="text-sm">Book an Appointment</span>
                  <FiUsers className="text-2xl" />
                </div>

                <div className="flex items-center justify-between rounded bg-[#159EEC] px-5 py-4 text-white">
                  <span className="text-sm">Book an Appointment</span>
                  <FiCreditCard className="text-2xl" />
                </div>
              </div>
            </div>
          </section>
          <section className="px-44 py-12 text-center sm:px-6 lg:px-8 lg:py-16">
            <p className="mb-3 text-xs font-bold uppercase tracking -[0.2em] text-[#159EEC] sm:text-sm">
                Welcome to Meddical
            </p>
            <h2 className="text-3xl font-bold text-bold text-[#1f2b6c] sm:text-4xl lg:text-5xl">
                A Great Place to Receive Care
            </h2>
            <p className = "mx-auto mt-5 max-w-2xl text-sm text-[#1f2b6c] sm:text-base">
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
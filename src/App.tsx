import { useState } from 'react';
import Contact from "./components/Contact";
import DevSection from "./components/DevSection";
import HorizontalScroller from "./components/HorizontalScroller";

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleNavClick = (scrollFunction: () => void) => {
    scrollFunction();
    closeMobileMenu();
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const scrollToClients = () => {
    const clientsSection = document.getElementById('clients');
    if (clientsSection) {
      const rect = clientsSection.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const targetTop = rect.top + scrollTop - 60; // 60px offset from top

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    }
  };

  const scrollToAppDev = () => {
    const appDevSection = document.getElementById('app-dev');
    if (appDevSection) {
      const rect = appDevSection.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const targetTop = rect.top + scrollTop - 60; // 10px offset from top

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="flex flex-row justify-center min-h-screen min-w-screen text-black font-oxanium">
      <div className="mx-auto w-full max-w-[1200px] text-sm z-10 pb-20">
        {/* nav */}
        <div className="fixed z-[2] mx-auto w-full max-w-[1200px] px-4 bg-white scale-0.1">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex flex-row justify-between items-center font-oxanium py-3 z-10">
            <div className="flex flex-row justify-between items-center gap-6">
              <div onClick={scrollToClients} className="cursor-pointer">Graphic Design</div>
              <div onClick={scrollToAppDev} className="cursor-pointer">Front-end Development</div>
            </div>
            <div className="mr-[30px] flex cursor-pointer items-center justify-between rounded-full bg-gray-100 px-6 py-1" onClick={scrollToContact}>
              Contact me
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex flex-row justify-between items-center font-oxanium py-3">
            <div className="flex flex-col">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex flex-col justify-center items-center w-8 h-8 space-y-1"
                aria-label="Toggle mobile menu"
              >
                <span className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-black transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </button>
            </div>
            <div className="mr-2 lg:mr-[30px] flex cursor-pointer items-center justify-between rounded-full bg-gray-100 px-6 py-1" onClick={() => handleNavClick(scrollToContact)}>
              Contact me
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-[1]">
              <div className="flex flex-col py-4 px-4 space-y-4 font-oxanium">
                <div
                  onClick={() => handleNavClick(scrollToClients)}
                  className="cursor-pointer hover:text-[#f05122] transition-colors"
                >
                  Graphic Design
                </div>
                <div
                  onClick={() => handleNavClick(scrollToAppDev)}
                  className="cursor-pointer hover:text-[#f05122] transition-colors"
                >
                  Front-end Development
                </div>
              </div>
            </div>
          )}
        </div>
        {/* content */}
        <div className="flex md:justify-between justify-center flex-wrap">
          <div className="mt-20 flex flex-col px-4 lg:pl-6">
            <div className="mb-2 font-oxanium text-6xl">
              My Name is
            </div>
            <div className="w-full lg:min-w-[430px] font-oxanium font-bold text-8xl">
              Ricky C.
            </div>

            <div className="ml-2 mt-10 w-full lg:max-w-[400px] font-oxanium text-xl text-gray-500">
              I design brand identities and visual systems that stay consistent across print, digital, and real-world spaces.
              From logos and signage to menus, marketing materials, and social media assets, I help businesses look cohesive wherever customers interact with them.
            </div>
            <div
              className="hidden lg:block ml-2 mt-14 rounded-lg bg-[#f05122] pb-2 pt-3 text-center font-oxanium text-lg text-white cursor-pointer"
              onClick={scrollToContact}
            >
              Contact Me
            </div>
          </div>

          <div className="relative top-6 lg:top-0 right-1">
            <img
              src="/ricky.jpg"
              alt="profile"
              className="w-full max-w-[700px]"
            />
            <div className="absolute right-6 bottom-10 lg:right-20 lg:top-100 max-w-[300px] h-[76px] rounded-tr-3xl rounded-b-3xl border border-white bg-black px-6 py-4 text-center font-oxanium text-base leading-4 text-white">
              <div className="font-oxanium cursor-pointer">Graphic Designer &</div>
              <div className="mt-2 font-oxanium">Front-end Developer</div>
            </div>
          </div>
        </div>
        <div id="clients" className="mt-4">
          <div className="mx-6 mt-20 flex pb-2 font-oxanium text-6xl border-b">
            My Clients
          </div>

          <HorizontalScroller
            title="Soleilki Asian Fusion Restaurant Group"
            description="Brand identity, menus, and marketing materials designed as a cohesive visual system across locations and touchpoints."
            dragIcon
            images={[
              "/soleilki/business card.jpg",
              "/soleilki/frontdoor.jpg",
              "/soleilki/main-menu.jpg",
              "/soleilki/drink-menu.jpg",
              "/soleilki/giftcert.jpg",
              "/soleilki/takeout-menu.jpg",
            ]}
            autoScrollSpeed={100} // Optional: adjust speed
          />

          <HorizontalScroller
            title="Bodega Pets - Foods and Supply"
            description="Logo design applied across window graphics, packaging, signage, apparel, and social media."
            images={[
              "/bodega/storefront.webp",
              "/bodega/window.webp",
              "/bodega/parking.webp",
              "/bodega/shirt.JPG",
              "/bodega/posts.jpg",
              "/bodega/bag.webp",
            ]}
            autoScrollSpeed={150} // Optional: adjust speed
          />

          <HorizontalScroller
            title="Harmonic Spa & Beauty"
            description="Large-format and pull-up banner graphic design, and digital LCD advertising visuals."
            images={[
              "/harmonic/outside.jpg",
              "/harmonic/banners.png",
              "/harmonic/lightbox3.png",
              "/harmonic/lightbox2.png",
              "/harmonic/lightbox1.png",
            ]}
            autoScrollSpeed={120} // Optional: adjust speed
          />

          <div className="mt-16">
            <HorizontalScroller
              title="John 316 Malaysian Delights"
              description="Environmental graphics and print collateral, including menus, business cards, signage, posters, and stickers."
              images={[
                "/john316/business card.png",
                "/john316/A-frame.jpg",
                "/john316/menu1.png",
                "/john316/menu2.png",
                "/john316/coming.jpg",
                "/john316/win1.jpg",
                "/john316/backgraphic.jpg",
                "/john316/image.jpg",
              ]}
              autoScrollSpeed={100} // Optional: adjust speed
            />
          </div>

          <div className="mt-16 mb-10">
            <div className="mx-6 text-3xl mt-10 font-bold">
              <span className="text-[#f05122]">//</span> Jacqine Au & Friends in
              Concert
            </div>
            <div className="mx-6 text-xl mb-6 text-gray-500 mt-2">
              Concert poster and program book design for an annual piano and
              guzheng performance, spanning eight consecutive years.
            </div>
            <img src="/jacq/hero pic.jpg" alt="profile" className="w-full min-h-[300px] object-cover" />
          </div>
          <div id="app-dev" className="mx-6 mt-20 flex pb-2 font-oxanium text-6xl border-b">
            App Dev.
          </div>
          <div className="px-6 mt-6 w-full font-oxanium text-xl text-gray-500">
            I design and build applications that solve real operational problems.
            My work focuses on clean user flows, scalable architecture, and real time systems.
            I translate business requirements into reliable, maintainable products.
          </div>
          <DevSection
            title="Gary's Patisserie Order Tracker"
            image="/app/gary.png"
            points={[
              "A full stack order management platform designed to streamline bakery operations during high demand periods.",
              "Centralized order views with pickup times and real time status visibility.",
              "Automatic generation of order tickets and print ready materials.",
              "Real time production batch tracking with clear item level progress.",
              "Integrated inventory management with product level control.",
              "Real time Shopify synchronization ensures a smooth end to end workflow."
            ]}
          />
          <DevSection
            title="Peaceful Restaurant Online Order"
            image="/app/peaceful.png"
            points={[
              "A custom built online ordering platform for a Chinese restaurant group with multiple locations across Greater Vancouver.",
              "Fully tailored shopping cart designed around the restaurant’s menu structure and ordering flow.",
              "Supports seamless multi location ordering from a single website.",
              "Orders are transmitted directly to in store POS systems for real time kitchen processing.",
              "Reduces manual order handling and improves operational efficiency.",
              "Built to scale for high volume ordering across restaurant locations."
            ]}
          />

          <DevSection
            title="Amazon Club � Seller & Reviewer Marketplace"
            image="/app/amazon.png"
            points={[
              "A marketplace platform connecting Amazon sellers with product reviewers through a structured discount based review system.",
              "Allows sellers to post products and offer discounts to interested reviewers.",
              "Enables reviewers to discover discounted products available for review.",
              "Provides a centralized dashboard to manage and track review submissions.",
              "Streamlines collaboration between sellers and reviewers in one platform."
            ]}
          />
          <DevSection
            title="Laviro - Mental Wellness Platform"
            image="/app/laravo.png"
            points={[
              "A mental wellness focused app designed as a safe space for young people to share stories and connect with a supportive community.",
              "Allows users to read, write, record, and listen to personal mental health stories.",
              "Encourages open conversation to help reduce stigma around mental health.",
              "Provides access to curated resources from community partners.",
              "Supports mental well being through peer connection without replacing professional counselling."
            ]}
          />
          <DevSection
            title="PomChat - Video Chat Platform"
            image="/app/pomchat.png"
            points={[
              "A real time video chat platform connecting users with hosts through interactive video sessions.",
              "Built with React, TypeScript, and Firebase for a scalable web experience.",
              "Integrates Agora for low latency video streaming and Easemob for messaging and chatrooms.",
              "Includes animated gifting and an in app token based monetization system.",
              "Features real time AI translation for multilingual communication.",
              "Offers AI powered host avatars to improve engagement and retention."
            ]}
          />
          <Contact />
        </div>
      </div>
    </div>
  );
}

export default App;

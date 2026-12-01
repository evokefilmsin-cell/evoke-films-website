import PodcastBooking from "./PodcastBooking";
import { portfolio, PortfolioPage } from "./PortfolioPage";
import { useState, useRef } from "react";

export default function EvokeFilmsServicesWebsite() {
  const [status, setStatus] = useState("idle");
  const busy = useRef(false);
  if (window.location.pathname.replace(/\/$/, "") === "/book-podcast") return <PodcastBooking />;
  if (window.location.pathname.startsWith("/projects/")) return <PortfolioPage />;
  const services = [
    {
      title: 'Commercial Films',
      description:
        'High-end ad films and branded campaigns crafted for digital, TV, and social media.',
    },
    {
      title: 'Corporate Videos',
      description:
        'Professional company profiles, factory films, founder stories, and internal communication videos.',
    },
    {
      title: 'Restaurant & Hospitality Content',
      description:
        'Cinematic food, ambience, chef, and customer experience videos for restaurants, cafes, and hotels.',
    },
    {
      title: 'Social Media Reels',
      description:
        'Fast-paced short-form content optimized for Instagram, YouTube Shorts, and TikTok.',
    },
    {
      title: 'Event Coverage',
      description:
        'Coverage for launches, weddings, corporate events, concerts, and private celebrations.',
    },
    {
      title: 'Podcast Studio Production',
      description:
        'Multi-camera podcast recording, editing, sound design, and studio setup support.',
    },
  ];

  return (
  <>


    <div className="min-h-screen bg-[#f8f5f4] text-black">
      {/* Hero */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-black/5">
  <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
  <div className="text-2xl font-bold tracking-wide">
  <span className="text-red-500">EVOKE</span>
  <span className="text-black">FILMS</span>
</div>

  <div className="hidden md:flex items-center gap-8 text-sm font-medium">
    <a href="#services" className="hover:text-red-500 transition relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-red-500 after:transition-all hover:after:w-full">Services</a>
    <a href="/book-podcast" className="hover:text-red-500 transition">Book Podcast</a>
    <a href="#portfolio" className="hover:text-red-500 transition relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-red-500 after:transition-all hover:after:w-full">Portfolio</a>
    <a href="#about" className="hover:text-red-500 transition relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-red-500 after:transition-all hover:after:w-full">About</a>
    <a href="#contact" className="hover:text-red-500 transition relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-red-500 after:transition-all hover:after:w-full">Contact</a>
  </div>

  <a
  href="#contact"
  className="px-6 py-3 rounded-full bg-red-500 text-white font-medium hover:bg-red-400 transition shadow-[0_12px_30px_rgba(255,59,59,0.25)] inline-flex items-center"
>
  Book Now
</a>
  </div>
</nav>
      <section className="relative overflow-hidden bg-[#111113] text-white">
        <style>{`
          @keyframes evoke-drift { 0%,100% {transform:translateY(-6px) rotate(-3deg)} 50% {transform:translateY(7px) rotate(3deg)} }
          .evoke-object {animation:evoke-drift 6s ease-in-out infinite;transition:filter .3s}
          .evoke-object:hover,.evoke-object:focus-visible {animation-play-state:paused;filter:brightness(1.3)}
          @media(prefers-reduced-motion:reduce){.evoke-object{animation:none}}
        `}</style>
        <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse at 50% 48%, #492025 0%, #19171b 40%, #111113 72%)"}}/>
        <div className="relative max-w-7xl mx-auto px-5 pt-10 pb-12 text-center">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-red-400">Independent creative production studio · Hyderabad</p>
          <div className="relative mx-auto max-w-6xl h-[490px] md:h-[590px]">
            <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
              <ellipse cx="500" cy="300" rx="320" ry="205" fill="none" stroke="#ffffff" strokeOpacity=".07" strokeDasharray="3 9"/>
              <ellipse cx="500" cy="300" rx="235" ry="145" fill="none" stroke="#ffffff" strokeOpacity=".06"/>
              {[[220,100],[780,100],[130,300],[870,300],[220,500],[780,500]].map(([x,y],i)=><g key={i}><path d={`M500 300 Q ${(500+x)/2+30} ${(300+y)/2-35} ${x} ${y}`} fill="none" stroke="#ff4655" strokeOpacity=".65" strokeWidth="1.2" vectorEffect="non-scaling-stroke"/><circle cx={x} cy={y} r="3" fill="#ff4655"/></g>)}
            </svg>
            <div className="absolute z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[65%] md:w-[52%] pointer-events-none">
              <p className="text-[9px] md:text-xs tracking-[.45em] uppercase text-zinc-400 mb-4">Everything begins here</p>
              <h1 className="font-black leading-[.82] tracking-[-.085em] text-[clamp(2.6rem,9vw,8rem)]" style={{textShadow:"0 5px 0 #78242c,0 16px 40px #000"}}><span className="text-red-500">EVOKE</span><span className="block text-white" style={{textShadow:"0 5px 0 #666,0 16px 40px #000"}}>FILMS</span></h1>
              <p className="mt-6 text-[9px] md:text-xs tracking-[.2em] uppercase text-zinc-400">Connect. Create. Collaborate.</p>
            </div>
            {[
              ["Commercial Films","/projects/commercial-campaign",22,16.7,"M12 27h76v54H12z M12 27l-4-17 75-9 5 17z M25 8l10 13 M48 5l10 13 M71 2l10 13 M22 44h56 M22 57h38"],
              ["Corporate Videos","#services",78,16.7,"M10 25h80v50H10z M37 75v12 M63 75v12 M27 87h46 M25 61l15-17 13 9 22-19"],
              ["Restaurant Content","/projects/restaurant-launch",13,50,"M8 66h84 M16 62a34 34 0 0 1 68 0 M50 28v-9 M44 19h12 M12 72h76"],
              ["Social Media Reels","#services",87,50,"M30 6h40v88H30z M45 14h10 M43 84h14 M43 34l18 13-18 13z"],
              ["Event Coverage","#services",22,83.3,"M12 76h76 M18 70V20h64v50 M18 20l64 50 M82 20L18 70 M30 32h40 M30 60h40 M50 10v10"],
              ["Podcast Production","/book-podcast",78,83.3,"M38 10h24v45a12 12 0 0 1-24 0z M28 46v9a22 22 0 0 0 44 0v-9 M50 77v14 M34 91h32 M38 25h24 M38 35h24"]
            ].map(([name,href,x,y,path],i)=><div key={name} className="absolute z-20 w-[27%] md:w-[22%]" style={{left:x+"%",top:y+"%",transform:"translate(-50%,-50%)"}}><a href={href} className="evoke-object group block focus-visible:outline focus-visible:outline-red-400 rounded-lg" style={{animationDelay:`-${i*.9}s`}}><svg viewBox="0 0 100 100" className="mx-auto w-14 h-14 md:w-28 md:h-28 overflow-visible" aria-hidden="true" style={{filter:"drop-shadow(5px 9px 0 #09090a) drop-shadow(0 0 12px #ff465544)"}}><path d={path} fill="#242429" stroke="#e5e5e5" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="88" cy="12" r="3" fill="#ff4655"/></svg><span className="block mt-2 text-[10px] md:text-sm font-medium tracking-wide text-zinc-300 group-hover:text-red-400">{name}</span></a></div>)}
          </div>
          <p className="text-xl md:text-3xl font-light tracking-tight">One studio. <span className="text-red-400">Infinite ways to tell a story.</span></p>
          <div className="flex flex-wrap justify-center gap-4 mt-7"><a href="#contact" className="px-7 py-3 rounded-full bg-red-500 text-white font-semibold hover:bg-red-600 transition">Start a Project</a><a href="#portfolio" className="px-7 py-3 rounded-full border border-white/30 hover:border-red-400 transition">Explore Our Work</a></div>
        </div>
      </section>

      <section aria-labelledby="client-heading" className="bg-white border-b border-black/10 py-14 md:py-20 overflow-hidden">
        <style>{`
          @keyframes evoke-client-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          .evoke-client-track { animation: evoke-client-scroll 42s linear infinite; }
          .evoke-client-window:hover .evoke-client-track, .evoke-client-window:focus-within .evoke-client-track { animation-play-state: paused; }
          @media (prefers-reduced-motion: reduce) { .evoke-client-track { animation: none; } .evoke-client-copy { display: none !important; } .evoke-client-window { overflow-x: auto; } }
        `}</style>
        <div className="max-w-7xl mx-auto px-6 text-center mb-10">
          <p className="text-red-500 text-xs uppercase tracking-[0.25em] mb-3">Our collaborations</p>
          <h2 id="client-heading" className="text-2xl md:text-4xl font-semibold tracking-tight">Brands &amp; Organisations We've Worked With</h2>
        </div>
        <div className="evoke-client-window overflow-hidden" tabIndex={0} aria-label="Client names, scrolling showcase">
          <div className="evoke-client-track flex w-max">
            {[0,1].map(copy => <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className={`flex shrink-0 ${copy ? "evoke-client-copy" : ""}`}>
              {[["Wizcraft","wizcraft"],["Brown Bear Bakers","brown-bear"],["Wild Waters","wild-waters"],["Vivaha Bhojanambu","vivaha-bhojanambu"],["Government of Telangana","telangana"],["Government of Andhra Pradesh","andhra-pradesh"],["Barkaas","barkaas"],["Telangana Gaddar Film Awards (TGFA)","tgfa"],["Gandikota Utsavalu","gandikota-utsavalu"]].map(([name,slug]) => <li key={slug} className="group w-52 md:w-64 px-6 py-3 min-h-40 flex flex-col gap-3 items-center justify-center text-center text-zinc-500 hover:text-red-500 transition-colors font-semibold text-sm md:text-base"><img src={`/${slug}.png`} alt="" onError={event => { event.currentTarget.hidden = true; }} className="h-20 w-36 object-contain grayscale group-hover:grayscale-0 transition duration-300" style={{maxWidth:"100%"}}/><span>{name}</span></li>)}
            </ul>)}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative overflow-hidden bg-[#111114] text-white py-20 md:py-28">
  <style>{`
    @keyframes evoke-service-scan { 0%,100% { transform:translateY(-24px); opacity:.25; } 50% { transform:translateY(24px); opacity:.85; } }
    .evoke-service-scan { animation:evoke-service-scan 5s ease-in-out infinite; }
    @media(prefers-reduced-motion:reduce){.evoke-service-scan{animation:none}}
  `}</style>
  <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{backgroundImage:"radial-gradient(ellipse at 85% 0%,rgba(255,45,65,.14),transparent 45%),linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px)",backgroundSize:"100% 100%,40px 40px,40px 40px"}}/>
  <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
      <div><p className="flex items-center gap-3 text-xs uppercase tracking-[.3em] text-red-400 mb-5"><span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_16px_#ff3040]"/>Our Services / 01—06</p>
      <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none">What we <span className="text-red-500 italic">create.</span></h2></div>
      <p className="max-w-sm text-zinc-400 leading-relaxed">Strategy, storytelling and production. Six creative capabilities, one connected vision.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {services.map((service,i)=>{
        const tags=["BRAND / ADVERTISING","BUSINESS / STORYTELLING","FOOD / EXPERIENCE","SOCIAL / SHORT FORM","LIVE / EXPERIENCES","STUDIO / CONVERSATIONS"];
        const links=["/projects/commercial-campaign","#contact","/projects/restaurant-launch","#contact","#contact","/book-podcast"];
        const paths=["M20 40h90v55H20z M110 55l35-18v60l-35-18 M32 28h55 M38 110h55","M25 100V65h22v35 M60 100V42h22v58 M95 100V20h22v80 M15 110h120 M20 55l38-25 38 4 30-22","M75 22a48 48 0 1 0 0 96 48 48 0 1 0 0-96 M75 40a30 30 0 1 0 0 60 30 30 0 1 0 0-60 M8 20v90 M142 20v90","M49 12h52v116H49z M66 45l25 15-25 15z M63 116h24 M15 35h20 M115 90h20","M20 105h110 M30 105V45h90v60 M20 45l55-32 55 32 M50 105V65h50v40 M10 20l15 10 M140 20l-15 10","M59 20a16 16 0 0 1 32 0v43a16 16 0 0 1-32 0z M45 56v9a30 30 0 0 0 60 0v-9 M75 95v25 M50 120h50 M15 50v20 M25 38v44 M125 38v44 M135 50v20"];
        return <a key={service.title} href={links[i]} className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#222226] to-[#151518] p-6 md:p-8 min-h-[300px] hover:border-red-500/60 hover:shadow-[0_0_40px_rgba(255,45,65,.12)] transition-all duration-300 ${i===0||i===5?"lg:col-span-2":""}`}>
          <div className="relative z-10 flex items-center justify-between"><span className="text-[10px] tracking-[.18em] text-zinc-400">{tags[i]}</span><span className="text-xs font-mono text-red-400">0{i+1}</span></div>
          <div aria-hidden="true" className="relative h-32 my-3 overflow-hidden">
            <svg viewBox="0 0 150 140" className="absolute h-full w-full text-red-400 opacity-80 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="75" cy="70" r="64" strokeOpacity=".15" strokeDasharray="3 6"/><circle cx="75" cy="70" r="51" strokeOpacity=".15"/><path d={paths[i]}/><path d="M0 70H150" className="evoke-service-scan" strokeOpacity=".35" strokeDasharray="4 5" style={{animationDelay:`-${i*.6}s`}}/></svg>
          </div>
          <div className="relative z-10"><h3 className="text-xl md:text-2xl font-semibold mb-3">{service.title}</h3><p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-lg">{service.description}</p><span className="inline-flex items-center gap-2 text-sm text-red-400 mt-5 font-medium">{i===5?"Book studio":i===0||i===2?"Explore work":"Start a project"} <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">↗</span></span></div>
        </a>
      })}
    </div>
    <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10 pt-7"><p className="text-sm text-zinc-400">Have something different in mind? Let's create it together.</p><a href="#contact" className="rounded-full bg-red-500 hover:bg-red-600 transition px-6 py-3 text-sm font-semibold text-white">Discuss your project ↗</a></div>
  </div>
</section>
{/* Portfolio Preview */}
<section id="portfolio" className="py-32 bg-[#faf7f6]">
  <div className="max-w-7xl mx-auto px-6 lg:px-12">
    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-red-500 mb-4">
          Selected Work
        </p>

        <h2 className="text-[2.8rem] md:text-[4rem] font-bold leading-[1] tracking-[-0.03em]">
          Recent
          <span className="block text-red-500 italic">Projects</span>
        </h2>
      </div>

      <p className="text-zinc-500 text-lg leading-8 max-w-xl">
        A glimpse into the films, campaigns, restaurant shoots, and content we’ve created for brands.
      </p>
    </div>

    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
      {portfolio.map((project) => (
        <a
          href={`/projects/${project.slug}`}
          key={project.title}
          className={`block group relative rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] ${
  project.title === 'Podcast Studio Production'
    ? 'h-[500px] lg:-mt-8'
    : 'h-[420px]'
}`}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <div className="absolute bottom-0 left-0 p-8">
  <p className="text-white text-2xl font-semibold leading-tight max-w-xs mb-4">
    {project.title}
  </p>

  <div className="flex items-center gap-2 text-white/80 group-hover:text-white transition">
    <span className="text-sm uppercase tracking-[0.2em]">
      View Project
    </span>
    <span className="group-hover:translate-x-1 transition">→</span>
  </div>
</div>
        </a>
      ))}
    </div>
  </div>
</section>
      {/* Process */}
      <section id="about" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
          <div className="max-w-2xl mb-14">
            <p className="text-orange-400 uppercase tracking-[0.3em] text-sm mb-4">
              How We Work
            </p>
            <h2 className="text-[2.8rem] md:text-[4rem] font-bold leading-[1] tracking-[-0.03em] mb-6">
  How We
  <span className="block text-red-500 italic">Work</span>
</h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-16">
            {[
  {
    title: 'Brief & Strategy',
    description: 'We understand your brand, goals, audience, and the story you want to tell.',
  },
  {
    title: 'Shoot Planning',
    description: 'Our team plans locations, shots, scripts, moodboards, and production details.',
  },
  {
    title: 'Production Day',
    description: 'We film everything with cinematic quality, lighting, direction, and precision.',
  },
  {
    title: 'Editing & Delivery',
    description: 'Your film is edited, polished, and delivered ready for every platform.',
  },
].map((step, index) => (
              <div
                key={step.title}
                className="rounded-[2rem] border border-black/10 bg-[#faf7f6] p-8 md:p-10 hover:-translate-y-2 transition-all duration-300 shadow-[0_10px_40px_rgba(0,0,0,0.04)]"
              >
                <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center font-bold text-lg mb-6">
  0{index + 1}
</div>
                <h3 className="text-2xl font-semibold text-black leading-tight">
  {step.title}
</h3>
<p className="mt-4 text-zinc-500 leading-8">
  {step.description}
</p>
              </div>
            ))}
          </div>
        </div>
      </section>
<section id="contact" className="py-32 bg-[#faf7f6]">
  <div className="max-w-7xl mx-auto px-6 lg:px-12">
    <div className="grid lg:grid-cols-2 gap-16 items-start">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-red-500 mb-4">
          Contact
        </p>

        <h2 className="text-[2.8rem] md:text-[4rem] font-bold leading-[1] tracking-[-0.03em] mb-6">
          Let’s Build
          <span className="block text-red-500 italic">Something Great</span>
        </h2>

        <p className="text-zinc-500 text-lg leading-9 max-w-xl mb-10">
          Tell us about your project, brand, restaurant, campaign, or podcast. We’ll get back to you and plan the perfect production.
        </p>

        <div className="space-y-6 text-zinc-600">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-400 mb-2">
              Email
            </p>
            <p className="text-xl font-medium">evokefilmsin@gmail.com</p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-400 mb-2">
              Phone
            </p>
            <p className="text-xl font-medium">+91 9066346316 +91 9959663666</p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-400 mb-2">
              Location
            </p>
            <p className="text-xl font-medium">Hyderabad, India</p>
          </div>
        </div>
      </div>

      <div className="relative bg-white rounded-[2.5rem] border border-black/10 p-8 md:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden">
  <div className="absolute top-0 right-0 w-40 h-40 bg-red-500/10 blur-[80px] rounded-full" />
        {status === "success" ? (
          <div className="relative text-center py-8 space-y-5" role="status">
            <div className="mx-auto w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-3xl" aria-hidden="true">✓</div>
            <h3 className="text-3xl font-bold">Thank you for reaching out!</h3>
            <p className="text-zinc-500 leading-7">Your enquiry has been received. Our team will get in touch with you shortly to discuss your project.</p>
            <button type="button" onClick={() => setStatus("idle")} className="w-full rounded-full bg-red-500 hover:bg-red-400 text-white py-4 font-semibold transition disabled:opacity-60">Send Another Inquiry</button>
            <p className="font-bold"><span className="text-red-500">EVOKE</span>FILMS</p>
            <p className="text-sm text-zinc-500">Connect. Create. Collaborate.</p>
          </div>
        ) : (
          <form name="contact" method="POST" className="relative space-y-5" aria-busy={status === "sending"} onSubmit={async (e) => {
            e.preventDefault();
            if (busy.current) return;
            busy.current = true;
            const form = e.currentTarget;
            const data = new FormData(form);
            setStatus("sending");
            try {
              const response = await fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams(data).toString(),
              });
              if (!response.ok) throw new Error("Submission failed");
              form.reset();
              setStatus("success");
            } catch {
              setStatus("error");
            } finally {
              busy.current = false;
            }
          }}>
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="subject" value="New Evoke Films Inquiry" />
            <div hidden><label>Leave empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div>
            <div><label htmlFor="contact-name" className="block text-sm uppercase tracking-[0.2em] text-zinc-400 mb-3">Name</label><input id="contact-name" name="name" autoComplete="name" placeholder="Your Name" required className="w-full rounded-2xl border border-black/10 px-5 py-4 outline-none focus:border-red-500 transition" /></div>
            <div><label htmlFor="contact-email" className="block text-sm uppercase tracking-[0.2em] text-zinc-400 mb-3">Email</label><input id="contact-email" type="email" name="email" autoComplete="email" placeholder="Email Address" required className="w-full rounded-2xl border border-black/10 px-5 py-4 outline-none focus:border-red-500 transition" /></div>
            <div><label htmlFor="contact-phone" className="block text-sm uppercase tracking-[0.2em] text-zinc-400 mb-3">Phone (optional)</label><input id="contact-phone" type="tel" name="phone" autoComplete="tel" placeholder="Your Phone Number" className="w-full rounded-2xl border border-black/10 px-5 py-4 outline-none focus:border-red-500 transition" /></div>
            <div><label htmlFor="contact-service" className="block text-sm uppercase tracking-[0.2em] text-zinc-400 mb-3">Service</label><select id="contact-service" name="service" defaultValue="" required onChange={event => { if (event.target.value === "Podcast Studio Production") window.location.assign("/book-podcast"); }} className="w-full rounded-2xl border border-black/10 px-5 py-4 outline-none focus:border-red-500 transition bg-white"><option value="" disabled>Select a service</option>{services.map(service => <option key={service.title}>{service.title}</option>)}<option>Photography</option><option>Videography</option><option>Digital Marketing</option><option>Other / Multiple Services</option></select></div>
            <div><label htmlFor="contact-message" className="block text-sm uppercase tracking-[0.2em] text-zinc-400 mb-3">Project Details</label><textarea id="contact-message" name="message" placeholder="Tell us about your project" rows="5" required className="w-full rounded-2xl border border-black/10 px-5 py-4 outline-none focus:border-red-500 transition resize-none" /></div>
            {status === "error" && <p role="alert" className="text-sm text-red-600">Unable to send your enquiry. Please try again or contact us by email.</p>}
            <button type="submit" disabled={status === "sending"} className="w-full rounded-full bg-red-500 hover:bg-red-400 text-white py-4 font-semibold transition disabled:opacity-60">{status === "sending" ? "Sending..." : "Send Inquiry"}</button>
          </form>
        )}
      </div>
    </div>
  </div>
</section>
      {/* CTA */}
      <section className="relative py-32">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,59,59,0.06),transparent_35%)]" />
  <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="rounded-[3rem] border border-black/10 bg-[radial-gradient(circle_at_top_left,rgba(255,59,59,0.12),transparent_40%),#fff] p-10 md:p-14 lg:p-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 shadow-[0_30px_80px_rgba(0,0,0,0.06)]">
          <div>
            <h2 className="text-[2.8rem] md:text-[4.5rem] font-bold leading-[0.95] tracking-[-0.04em] mb-6">
  Ready To Tell
  <span className="block text-red-500 italic">Your Story?</span>
</h2>
            <p className="text-zinc-500 text-lg md:text-xl leading-9 max-w-2xl">
  Let’s create a film, campaign, or podcast that makes your brand impossible to ignore.
</p>
          </div>
          <a
  href="#contact"
  className="px-10 py-5 rounded-full bg-red-500 hover:bg-red-400 text-white font-semibold text-lg transition shadow-[0_20px_40px_rgba(255,59,59,0.25)] whitespace-nowrap inline-flex items-center"
>
  Contact Evoke Films
</a>
        </div>
       </div>
      </section>
      <section className="py-20">
  <div className="max-w-7xl mx-auto px-6 lg:px-12">
    <div className="h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent" />
  </div>
</section>
      <footer className="border-t border-black/10">
  <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
    <div className="text-xl font-bold tracking-wide">
      <span className="text-red-500">EVOKE</span>
      <span className="text-black">FILMS</span>
    </div>

    <div className="flex items-center gap-8 text-sm uppercase tracking-[0.2em] text-zinc-500">
      <a href="https://www.instagram.com/evokefilmsindia/" target="_blank" rel="noopener noreferrer" aria-label="Evoke Films on Instagram (opens in new tab)" className="inline-flex items-center gap-2 hover:text-red-500 transition"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>Instagram</a>
      <a href="#" className="hover:text-red-500 transition relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-red-500 after:transition-all hover:after:w-full">
        Behance
      </a>
      <a href="#" className="hover:text-red-500 transition relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-red-500 after:transition-all hover:after:w-full">
        YouTube
      </a>
    </div>

    <p className="text-sm text-zinc-400">
      © 2026 Evoke Films. All rights reserved.
    </p>
  </div>
</footer>
      </div>
  </>
);
}

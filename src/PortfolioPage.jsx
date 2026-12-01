export const portfolio = [
        {
          slug: 'restaurant-launch', title: 'Restaurant Launch Film',
          image:
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
        },
        {
          slug: 'podcast-production', title: 'Podcast Studio Production',
          image:
            '/podcast-hero.png',
        },
        {
          slug: 'commercial-campaign', title: 'Commercial Ad Campaign',
          image:
            '/commercial-ad-campaign.png',
        },
      ];

const descriptions = {
  "restaurant-launch": "Restaurant launch films, food photography, ambience videos and hospitality campaigns.",
  "podcast-production": "Multi-camera podcast recording, interviews, editing and short-form content.",
  "commercial-campaign": "Brand films, advertising campaigns and cinematic commercial production."
};

// Add real client projects here. Each entry: { slug, title, client, description, image, youtubeId, gallery: [{src, alt}] }.
const projects = { "restaurant-launch": [], "podcast-production": [], "commercial-campaign": [] };

export function PortfolioPage() {
  const [, , categorySlug, projectSlug] = window.location.pathname.split("/");
  const category = portfolio.find(item => item.slug === categorySlug);
  const entries = projects[categorySlug] || [];
  const project = entries.find(item => item.slug === projectSlug);
  const missing = !category || (projectSlug && !project);
  const title = missing ? "Project not found" : project?.title || category.title;
  const cta = "inline-flex rounded-full bg-red-500 px-8 py-4 text-white font-semibold hover:bg-red-600 transition";
  return (
    <main className="min-h-screen bg-[#f8f5f4] text-black">
      <nav className="sticky top-0 z-50 bg-white/95 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between gap-4">
          <a href="/" className="text-xl md:text-2xl font-bold"><span className="text-red-500">EVOKE</span>FILMS</a>
          <a href="/#portfolio" className="text-sm font-medium hover:text-red-500">Portfolio</a>
          <a href="/#contact" className="rounded-full bg-red-500 px-5 py-3 text-white text-sm font-semibold">Book Now</a>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 md:py-16">
        <a href={project ? "/projects/" + categorySlug : "/#portfolio"} className="text-sm font-medium hover:text-red-500">← Back to {project ? "category" : "portfolio"}</a>
        <p className="mt-10 text-sm uppercase tracking-[0.3em] text-red-500">Selected Work</p>
        <h1 className="mt-4 text-4xl md:text-7xl font-bold tracking-tight">{title}</h1>
        {!missing && <>
          <p className="mt-5 text-lg text-zinc-600 max-w-2xl">{project?.client || descriptions[categorySlug]}</p>
          {categorySlug === "podcast-production" && <a href="/book-podcast" className={cta + " mt-6"}>Book Podcast Studio →</a>}
          <div className="relative mt-10 rounded-[2rem] overflow-hidden">
            <img src={project?.image || category.image} alt={project ? project.title : categorySlug === "podcast-production" ? "Evoke Films podcast studio recording" : "Illustrative category cover"} className="w-full h-[280px] md:h-[480px] object-cover" />
            {!project && categorySlug !== "podcast-production" && <span className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-3 py-2 rounded-full">Illustrative cover</span>}
          </div>
          {project ? <section className="py-12 space-y-8">
            {project.youtubeId && <iframe className="w-full aspect-video rounded-2xl" src={"https://www.youtube-nocookie.com/embed/" + project.youtubeId} title={project.title} allowFullScreen loading="lazy" />}
            <h2 className="text-3xl font-bold">About the project</h2><p className="text-zinc-600 leading-8">{project.description}</p>
            {!!project.gallery?.length && <><h2 className="text-3xl font-bold">Project gallery</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{project.gallery.map((image) => <img key={image.src} src={image.src} alt={image.alt} loading="lazy" className="w-full aspect-[4/3] object-cover rounded-2xl" />)}</div></>}
          </section> : <section className="py-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Client Projects</h2>
            {entries.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{entries.map(item => <a key={item.slug} href={"/projects/" + categorySlug + "/" + item.slug} className="block bg-white rounded-2xl overflow-hidden border border-black/10"><img src={item.image} alt={item.title} className="w-full aspect-video object-cover"/><div className="p-6"><h3 className="text-xl font-bold">{item.title}</h3><p className="text-zinc-500 mt-2">{item.client}</p><p className="text-red-500 mt-4">View Project →</p></div></a>)}</div> : <div className="rounded-[2rem] border border-black/10 bg-white p-10 text-center"><h3 className="text-2xl font-semibold">Project showcase coming soon</h3><p className="text-zinc-500 mt-3">Films and project galleries will be added here.</p></div>}
          </section>}
        </>}
        <div className="mt-8 rounded-[2rem] bg-white border border-black/10 p-8 md:p-12 flex flex-wrap items-center justify-between gap-6"><h2 className="text-3xl font-bold">Ready to tell your story?</h2><a href={categorySlug === "podcast-production" ? "/book-podcast" : "/#contact"} className={cta}>{categorySlug === "podcast-production" ? "Book Podcast Studio" : "Book a Similar Project"}</a></div>
      </div>
      <footer className="border-t border-black/10 text-center py-8 text-sm text-zinc-500"><div className="mb-4"><a href="https://www.instagram.com/evokefilmsindia/" target="_blank" rel="noopener noreferrer" aria-label="Evoke Films on Instagram (opens in new tab)" className="inline-flex items-center gap-2 hover:text-red-500 transition"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>Instagram</a></div>© 2026 Evoke Films. Connect. Create. Collaborate.</footer>
    </main>
  );
}

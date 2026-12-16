import {website} from "@/lib/website";

export async function WhatsAppButton(){
 const {site}=await website("home");
const message = encodeURIComponent("Hello Hearts by Charming! I found you on your website and would like to know more.");


  return (
    <a
      href={`${site.contact.whatsappHref}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="anim-pop group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-black/30 transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] sm:bottom-6 sm:right-6"
      style={{ animationDelay: "1.6s" }}
    >
      <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden>
        <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.2 21.8l4.8-1.3A9.8 9.8 0 1 0 12 2.2Zm5.7 13.8c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6a12.9 12.9 0 0 1-5-4.4c-.4-.5-1-1.5-1-2.8 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.5c-.2.2-.3.4-.1.6.2.4.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.5Z" />
      </svg>
      <span className="hidden pr-1 text-sm font-bold sm:group-hover:inline">Chat with us</span>
    </a>
  );
}


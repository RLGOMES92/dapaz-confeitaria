import { POT_CAKES, PORTFOLIO_ITEMS } from "@/data/products";
import Hero from "@/components/ui/Hero";
import SectionHeader from "@/components/ui/SectionHeader";
import PotCakeCard from "@/components/catalog/PotCakeCard";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import { CartButton, CartDrawer, SocialButtons } from "@/components/cart/CartDrawer";

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────── */}
      <Hero />

      <main className="max-w-lg mx-auto px-4 pb-32 space-y-12">

        {/* ── Section 1: Pronta Entrega ─────────────── */}
        <section>
          <SectionHeader
            emoji="🍫"
            title="Pronta Entrega"
            subtitle="Bolos de pote fresquinhos, disponíveis hoje. Pedido via WhatsApp."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {POT_CAKES.map((product) => (
              <PotCakeCard key={product.id} product={product} />
            ))}
          </div>

          {/* Stock notice */}
          <p className="text-center text-[11px] text-stone-400 mt-4">
            ⚡ Estoque limitado · Atualizado diariamente
          </p>
        </section>

        {/* ── Divider ───────────────────────────────── */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-stone-200" />
          <span className="text-stone-300 text-lg">✦</span>
          <div className="flex-1 h-px bg-stone-200" />
        </div>

        {/* ── Section 2: Encomendas & Portfólio ──────── */}
        <section>
          <SectionHeader
            emoji="✨"
            title="Encomendas & Portfólio"
            subtitle="Bolos confeitados e papelaria personalizados para o seu evento. Solicite um orçamento pelo WhatsApp."
          />

          <PortfolioGallery items={PORTFOLIO_ITEMS} />
        </section>

        {/* ── Divider ───────────────────────────────── */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-stone-200" />
          <span className="text-stone-300 text-lg">✦</span>
          <div className="flex-1 h-px bg-stone-200" />
        </div>

        {/* ── Section 3: Onde estamos / Horário ──────── */}
        <section id="onde-estamos" aria-label="Onde estamos e horário de funcionamento">
          <SectionHeader
            emoji="📍"
            title="Onde estamos"
            subtitle="Da Paz Confeitaria — Vila Andrade, Morumbi, São Paulo."
          />

          <div className="bg-white rounded-3xl border border-stone-100 shadow-sm p-5 space-y-4 text-sm text-stone-600">
            <address className="not-italic leading-relaxed">
              <p className="font-display text-base font-bold text-stone-800">
                Da Paz Confeitaria
              </p>
              <p>Rua Cascado, 38 — Vila Andrade</p>
              <p>São Paulo - SP, CEP 05734-040</p>
              <p className="text-xs text-stone-400">
                Condomínio Sonata Morumbi Melodia
              </p>
            </address>

            <div>
              <p className="font-semibold text-stone-800 mb-1">🕘 Horário de funcionamento</p>
              <ul className="space-y-0.5">
                <li className="flex justify-between gap-2">
                  <span>Segunda a sexta</span>
                  <span className="font-semibold text-stone-800">9h – 18h</span>
                </li>
                <li className="flex justify-between gap-2">
                  <span>Sábado</span>
                  <span className="font-semibold text-stone-800">9h – 13h</span>
                </li>
                <li className="flex justify-between gap-2">
                  <span>Domingo</span>
                  <span className="font-semibold text-stone-800">Fechado</span>
                </li>
              </ul>
              <p className="text-xs text-stone-400 mt-2">
                Fora do horário, pedidos e orçamentos pelo WhatsApp.
              </p>
            </div>

            <div>
              <p className="font-semibold text-stone-800 mb-1">💬 Fale com a gente</p>
              <p>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/5511951799052"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-rose-500 underline underline-offset-2"
                >
                  (11) 95179-9052
                </a>{" "}
                — Carol
              </p>
              <p>
                Instagram:{" "}
                <a
                  href="https://www.instagram.com/dapaz_confeitaria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-rose-500 underline underline-offset-2"
                >
                  @dapaz_confeitaria
                </a>
              </p>
            </div>

            <div>
              <p className="font-semibold text-stone-800 mb-1">🚗 Atendemos</p>
              <p>
                Vila Andrade, Morumbi, Panamby, Jardim Sul e Campo Limpo — São Paulo.
              </p>
              <p className="text-xs text-stone-400 mt-1">
                Bolos personalizados por encomenda: mínimo de 48h de antecedência
                e 50% de sinal via Pix.
              </p>
            </div>
          </div>
        </section>

        {/* ── Footer ────────────────────────────────── */}
        <footer className="text-center space-y-1 pt-4">
          <p className="font-display text-base font-semibold text-stone-600">
            Da Paz Confeitaria ✦ Vila Andrade, Morumbi — São Paulo
          </p>
          <p className="text-[11px] text-stone-400">
            Rua Cascado, 38 — Vila Andrade · Seg a sex 9h–18h, sáb 9h–13h · WhatsApp (11) 95179-9052
          </p>
          <p className="text-[11px] text-stone-400">
            Feito com 💕 em Vila Andrade, São Paulo
          </p>
        </footer>
      </main>

      {/* ── Cart (floating button + drawer) ─────────── */}
      <CartButton />
      <CartDrawer />
      <SocialButtons />
    </>
  );
}

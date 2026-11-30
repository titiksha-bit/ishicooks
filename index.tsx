import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Heart, MessageCircle, ShoppingBag, UtensilsCrossed } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import coffeePhoto from "@/assets/chocolate-iced-coffee.jpeg.asset.json";
import logoAsset from "@/assets/ishi-cooks-logo.png.asset.json";
import {
  BUSINESS_WHATSAPP_NUMBER,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  WHATSAPP_NUMBER_PLACEHOLDER,
} from "@/lib/menu-data";
import { createWhatsAppOrderUrl, getOrderTotal } from "@/lib/order-message";
import { formatRupees } from "@/lib/rupees";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Our menu", href: "#menu" },
  { label: "About us", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ishi Cooks | Order Homemade Comfort Food" },
      {
        name: "description",
        content:
          "Choose a comforting Ishi Cooks favourite, see your order total, and send your selection on WhatsApp.",
      },
      { property: "og:title", content: "Ishi Cooks | Order Homemade Comfort Food" },
      {
        property: "og:description",
        content:
          "Choose a comforting Ishi Cooks favourite, see your order total, and send your selection on WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Ishi Cooks | Order Homemade Comfort Food" },
      {
        name: "twitter:description",
        content:
          "Choose a comforting Ishi Cooks favourite, see your order total, and send your selection on WhatsApp.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const visibleItems = useMemo(
    () =>
      MENU_ITEMS.filter(
        (item) => activeCategory === "All" || item.category === activeCategory,
      ),
    [activeCategory],
  );
  const selectedItems = useMemo(
    () => MENU_ITEMS.filter((item) => selectedIds.includes(item.id)),
    [selectedIds],
  );
  const orderTotal = getOrderTotal(selectedItems);
  const orderUrl = createWhatsAppOrderUrl(BUSINESS_WHATSAPP_NUMBER, selectedItems);
  const isPlaceholderNumber = BUSINESS_WHATSAPP_NUMBER === WHATSAPP_NUMBER_PLACEHOLDER;

  const handleItemChange = (itemId: string, isChecked: boolean) => {
    setSelectedIds((currentIds) => {
      if (isChecked) {
        return currentIds.includes(itemId) ? currentIds : [...currentIds, itemId];
      }
      return currentIds.filter((id) => id !== itemId);
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <a href="#home" className="flex min-w-0 items-center gap-3" aria-label="Ishi Cooks home">
            <img
              src={logoAsset.url}
              alt="Ishi Cooks logo"
              className="size-12 shrink-0 rounded-full border border-border bg-card object-cover shadow-sm"
            />
            <span className="min-w-0">
              <span className="block font-display text-lg leading-tight text-espresso">
                Ishi Cooks
              </span>
              <span className="block text-[10px] font-semibold uppercase leading-tight text-brand-pink">
                Homemade with love
              </span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Button asChild variant="outline" size="sm" className="shrink-0">
            <a href="#order-summary" aria-label={`Order summary, ${selectedItems.length} items selected`}>
              <ShoppingBag aria-hidden="true" />
              <span className="hidden sm:inline">Your order</span>
              <span className="grid size-5 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                {selectedItems.length}
              </span>
            </a>
          </Button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-w-7xl items-center justify-around border-t border-border px-3 py-2 md:hidden"
        >
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-2 py-1 text-xs font-medium text-muted-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="scroll-mt-28 border-b border-border">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-5 sm:px-8 sm:py-8 md:grid-cols-[0.95fr_1.05fr] md:gap-14 md:py-12">
            <div className="order-1">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-blush px-3 py-1.5 text-[11px] font-semibold uppercase text-primary">
                <Heart size={14} fill="currentColor" aria-hidden="true" />
                Homemade with love
              </p>
              <h1 className="mt-4 flex flex-wrap items-baseline gap-x-3 text-foreground">
                <span className="font-script text-7xl font-semibold leading-none text-brand-pink sm:text-8xl">
                  Ishi
                </span>
                <span className="font-display text-6xl leading-none sm:text-7xl md:text-8xl">
                  Cooks
                </span>
              </h1>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
                A little comfort on a plate, a favourite sip in hand, and something lovely to share.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="h-12 px-6">
                  <a href="#menu">
                    Explore our menu
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <span className="hidden items-center gap-2 text-sm text-muted-foreground sm:inline-flex">
                  <UtensilsCrossed size={16} className="text-brand-orange" aria-hidden="true" />
                  Made for your kind of comfort
                </span>
              </div>
            </div>

            <figure className="order-2 min-w-0">
              <img
                src={coffeePhoto.url}
                alt="Two creamy iced coffees dusted with cocoa"
                className="aspect-[16/10] w-full rounded-lg border border-border object-cover shadow-sm sm:aspect-[4/3] md:aspect-[5/4]"
                fetchPriority="high"
              />
              <figcaption className="mt-2 hidden items-center justify-between gap-3 text-xs text-muted-foreground sm:flex">
                <span>Something cool and creamy for your day</span>
                <span className="font-medium text-espresso">Chocolate iced coffee</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="about" className="scroll-mt-28 bg-blush">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16 md:py-16">
            <div>
              <p className="text-xs font-semibold uppercase text-primary">A table for comfort</p>
              <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight text-espresso sm:text-4xl">
                Familiar favourites, made for the moments in between.
              </h2>
            </div>
            <div className="border-l-2 border-brand-orange pl-5 sm:pl-6">
              <p className="leading-relaxed text-muted-foreground">
                Choose from warming Indian comfort food, creamy pasta, noodles, or a café-style sip.
                Find something for a quiet lunch, a shared table, or simply a craving that needs
                answering.
              </p>
              <p className="mt-3 inline-flex items-center gap-2 font-script text-2xl font-semibold text-brand-pink">
                Made with love <Heart size={17} fill="currentColor" aria-hidden="true" />
              </p>
            </div>
          </div>
        </section>

        <section id="menu" className="scroll-mt-28">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase text-primary">The menu</p>
                <h2 className="mt-2 font-display text-4xl text-espresso sm:text-5xl">
                  Pick what feels good.
                </h2>
                <p className="mt-3 max-w-xl text-muted-foreground">
                  A handful of cosy favourites, ready to make your own.
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                {selectedItems.length === 0
                  ? "Choose a dish to start your order"
                  : `${selectedItems.length} ${selectedItems.length === 1 ? "dish" : "dishes"} selected`}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter menu by category">
              {MENU_CATEGORIES.map((category) => (
                <Button
                  key={category}
                  type="button"
                  size="sm"
                  variant={activeCategory === category ? "default" : "outline"}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                const checkboxId = `menu-item-${item.id}`;

                return (
                  <article
                    key={item.id}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 left-3 rounded-sm bg-background/95 px-2.5 py-1 text-[11px] font-medium text-espresso">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <h3 className="font-display text-xl text-espresso">{item.name}</h3>
                      <p className="mt-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                        <span className="font-semibold text-primary">{formatRupees(item.price)}</span>
                        <label
                          htmlFor={checkboxId}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-foreground hover:bg-blush"
                        >
                          <Checkbox
                            id={checkboxId}
                            checked={isSelected}
                            onCheckedChange={(checked) => handleItemChange(item.id, checked === true)}
                            aria-label={`${isSelected ? "Remove" : "Add"} ${item.name} ${isSelected ? "from" : "to"} your order`}
                          />
                          {isSelected ? "Added" : "Add to order"}
                        </label>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-28 border-y border-border bg-accent/50">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase text-primary">A little note?</p>
              <h2 className="mt-2 font-display text-2xl text-espresso sm:text-3xl">
                Make the order yours.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Pick your favourites, then add a note or question to your WhatsApp message before
                sending.
              </p>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <a href="#order-summary">
                Continue to your order
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>

        <section id="order-summary" className="scroll-mt-28 bg-background">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[0.85fr_1.15fr] md:items-start md:gap-16 md:py-20">
            <div>
              <p className="text-xs font-semibold uppercase text-primary">Your order</p>
              <h2 className="mt-2 font-display text-4xl text-espresso sm:text-5xl">
                A little something lovely.
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                Your picks and their prices, together in one place.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-5 shadow-sm sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl text-espresso">Order summary</h3>
                <span className="text-sm text-muted-foreground" aria-live="polite">
                  {selectedItems.length} {selectedItems.length === 1 ? "item" : "items"}
                </span>
              </div>

              {selectedItems.length > 0 ? (
                <ul className="mt-5 divide-y divide-border">
                  {selectedItems.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-4 py-3">
                      <span className="text-sm text-foreground">{item.name}</span>
                      <span className="shrink-0 text-sm font-medium text-espresso">
                        {formatRupees(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 border-y border-dashed border-border py-5 text-sm leading-relaxed text-muted-foreground">
                  Your order is waiting for its first favourite. Choose any dish from the menu above.
                </p>
              )}

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-5">
                <span className="font-medium text-foreground">Total</span>
                <span className="font-display text-2xl text-primary" aria-live="polite">
                  {formatRupees(orderTotal)}
                </span>
              </div>

              {selectedItems.length > 0 ? (
                <Button asChild size="lg" className="mt-5 h-12 w-full">
                  <a href={orderUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle aria-hidden="true" />
                    PLACE ORDER ON WHATSAPP
                  </a>
                </Button>
              ) : (
                <Button type="button" size="lg" disabled className="mt-5 h-12 w-full">
                  <MessageCircle aria-hidden="true" />
                  PLACE ORDER ON WHATSAPP
                </Button>
              )}

              {isPlaceholderNumber ? (
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  WhatsApp is set to a temporary demo number. Replace it with your business number
                  before accepting orders.
                </p>
              ) : null}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-blush">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <a href="#home" className="font-display text-lg text-espresso">
            Ishi <span className="font-script text-xl text-brand-pink">Cooks</span>
          </a>
          <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            Homemade with love <Heart size={13} className="text-brand-pink" aria-hidden="true" />
          </p>
        </div>
      </footer>
    </div>
  );
}
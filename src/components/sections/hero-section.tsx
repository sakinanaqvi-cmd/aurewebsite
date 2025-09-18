import { WaitlistForm } from "@/components/ui/waitlist-form";

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto text-center space-y-12 animate-fade-in">
        {/* Brand */}
        <div className="space-y-2">
          <h1 className="text-hero font-editorial text-foreground">
            aure
          </h1>
          <div className="w-16 h-0.5 bg-foreground mx-auto"></div>
        </div>

        {/* Main Tagline */}
        <div className="space-y-6 max-w-3xl mx-auto">
          <h2 className="text-display font-editorial text-foreground leading-tight">
            your icons, your look. made effortless.
          </h2>
          
          <p className="text-xl font-body text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            an ai stylist that helps you recreate outfits from your favorite icons—on your budget.
          </p>
        </div>

        {/* Waitlist Form - Centered */}
        <div className="flex justify-center w-full pt-8">
          <WaitlistForm size="large" className="w-full max-w-md" />
        </div>

        {/* Subtle CTA hint */}
        <p className="text-sm font-body text-muted-foreground">
          join 10,000+ style enthusiasts on the waitlist
        </p>
      </div>
    </section>
  );
}
import rachelGreenOutfit from "@/assets/rachel-green-outfit.jpg";
import outfitPieces from "@/assets/outfit-pieces.jpg";
import { WaitlistForm } from "@/components/ui/waitlist-form";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
export function VisualMockups() {
  const {
    elementRef: headerRef,
    isVisible: headerVisible
  } = useScrollAnimation<HTMLDivElement>(0);
  const {
    elementRef: imagesRef,
    isVisible: imagesVisible
  } = useScrollAnimation<HTMLDivElement>(300);
  const {
    elementRef: statsRef,
    isVisible: statsVisible
  } = useScrollAnimation<HTMLDivElement>(600);
  return <section className="px-6 py-24 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className={`text-center mb-16 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-display font-editorial text-foreground mb-4">
            see the magic
          </h2>
          <div className="w-12 h-0.5 bg-foreground mx-auto mb-6"></div>
          <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
            from celebrity red carpet moments to affordable everyday style—aure bridges the gap between inspiration and reality
          </p>
        </div>

        <div className="relative">
          {/* Main Layout with Rachel Green outfit and pieces */}
          <div ref={imagesRef} className={`grid md:grid-cols-2 gap-8 items-start transition-all duration-700 ${imagesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Left side - Rachel Green inspiration */}
            <div className="relative">
              <div className="relative overflow-hidden bg-background border border-foreground">
                <img src={rachelGreenOutfit} alt="Rachel Green iconic 90s outfit inspiration with cream sweater and jeans" className="w-full h-auto object-cover" />
                <div className="absolute top-4 left-4">
                  <div className="bg-background border border-foreground px-3 py-1">
                    <span className="font-body text-xs text-foreground">rachel green inspiration</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Aure recreation with centered waitlist form */}
            <div className="space-y-6">
              <div className="relative overflow-hidden bg-background border border-foreground">
                <img src={outfitPieces} alt="Affordable outfit pieces recreating Rachel Green's style" className="w-full h-auto object-cover" />
                <div className="absolute top-4 right-4">
                  <div className="bg-foreground text-background px-3 py-1">
                    <span className="font-body text-xs">aure recreation</span>
                  </div>
                </div>
              </div>
              
              {/* Centered waitlist form */}
              
            </div>
          </div>

          {/* Example Stats */}
          <div ref={statsRef} className={`mt-12 grid md:grid-cols-3 gap-8 text-center transition-all duration-700 ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="space-y-2">
              <div className="text-3xl font-editorial text-foreground">$1,200</div>
              <div className="font-body text-sm text-muted-foreground">original look cost</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-editorial text-foreground">$180</div>
              <div className="font-body text-sm text-muted-foreground">aure alternative</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-editorial text-foreground">92%</div>
              <div className="font-body text-sm text-muted-foreground">style similarity</div>
            </div>
          </div>
        </div>
      </div>
    </section>;
}
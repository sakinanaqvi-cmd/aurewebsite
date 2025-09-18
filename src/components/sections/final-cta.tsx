import { WaitlistForm } from "@/components/ui/waitlist-form";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function FinalCTA() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation<HTMLDivElement>(0);
  const { elementRef: formRef, isVisible: formVisible } = useScrollAnimation<HTMLDivElement>(300);
  const { elementRef: benefitsRef, isVisible: benefitsVisible } = useScrollAnimation<HTMLDivElement>(500);

  return <section className="px-6 py-24">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div 
          ref={headerRef}
          className={`space-y-6 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-display font-editorial text-foreground">
            be the first to try aure.
          </h2>
          <p className="text-xl font-body text-muted-foreground">
            join the waitlist today.
          </p>
          <div className="w-16 h-0.5 bg-foreground mx-auto"></div>
        </div>

        <div className="space-y-8">
          <div 
            ref={formRef}
            className={`flex justify-center w-full transition-all duration-700 ${
              formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <WaitlistForm size="large" className="w-full max-w-md" />
          </div>
          
          <div 
            ref={benefitsRef}
            className={`space-y-4 text-sm font-body text-muted-foreground transition-all duration-700 ${
              benefitsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p>early access begins soon!</p>
            <p className="flex items-center justify-center gap-8">
              <span>✓ free to join</span>
              <span>✓ exclusive previews</span>
              <span>✓ founder's pricing</span>
            </p>
          </div>
        </div>
      </div>
    </section>;
}
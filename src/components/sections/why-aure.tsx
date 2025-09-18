import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function WhyAure() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation<HTMLDivElement>(0);
  const { elementRef: text1Ref, isVisible: text1Visible } = useScrollAnimation<HTMLParagraphElement>(200);
  const { elementRef: text2Ref, isVisible: text2Visible } = useScrollAnimation<HTMLParagraphElement>(400);
  const { elementRef: gridRef, isVisible: gridVisible } = useScrollAnimation<HTMLDivElement>(600);

  return (
    <section className="px-6 py-24">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div 
          ref={headerRef}
          className={`space-y-4 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-display font-editorial text-foreground">
            why aure?
          </h2>
          <div className="w-12 h-0.5 bg-foreground mx-auto"></div>
        </div>

        <div className="space-y-8 max-w-3xl mx-auto">
          <p 
            ref={text1Ref}
            className={`text-xl font-body text-foreground leading-relaxed transition-all duration-700 ${
              text1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            we believe great style shouldn't be exclusive to those with unlimited budgets. 
          </p>
          
          <p 
            ref={text2Ref}
            className={`text-lg font-body text-muted-foreground leading-relaxed transition-all duration-700 ${
              text2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            aure democratizes fashion by using artificial intelligence to help you discover, 
            organize, and shop outfits inspired by your favorite style icons—all within your 
            personal budget. from red carpet looks to street style moments, aure finds the 
            affordable pieces that capture the essence of any outfit.
          </p>

          <div 
            ref={gridRef}
            className={`grid md:grid-cols-3 gap-8 pt-12 transition-all duration-700 ${
              gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="space-y-3">
              <h3 className="font-editorial text-lg text-foreground">discover</h3>
              <p className="font-body text-muted-foreground text-sm">
                explore endless style inspiration from celebrities, influencers, and fashion icons
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-editorial text-lg text-foreground">organize</h3>
              <p className="font-body text-muted-foreground text-sm">
                save and categorize your favorite looks in personalized style boards
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-editorial text-lg text-foreground">shop</h3>
              <p className="font-body text-muted-foreground text-sm">
                find budget-friendly alternatives that capture the essence of luxury looks
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
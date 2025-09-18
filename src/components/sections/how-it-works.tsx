import { Search, Sparkles, ShoppingBag } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "choose your inspo and budget",
    description: "upload a photo or describe your dream look. set your budget and style preferences."
  },
  {
    number: "02", 
    icon: Sparkles,
    title: "aure finds affordable pieces",
    description: "our ai analyzes your inspiration and finds similar pieces within your price range."
  },
  {
    number: "03",
    icon: ShoppingBag, 
    title: "shop the look",
    description: "get a curated list of affordable alternatives that capture the essence of your inspiration."
  }
];

export function HowItWorks() {
  return (
    <section className="px-6 py-24 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-display font-editorial text-foreground mb-4">
            how it works
          </h2>
          <div className="w-12 h-0.5 bg-foreground mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {steps.map((step, index) => (
            <div 
              key={step.number} 
              className="text-center space-y-6 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Step Number */}
              <div className="text-6xl font-editorial text-muted-foreground/30 mb-4">
                {step.number}
              </div>
              
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 border-2 border-foreground flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-foreground" strokeWidth={1.5} />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-editorial text-foreground">
                  {step.title}
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
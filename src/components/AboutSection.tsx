import { Mail } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-gradient-to-b from-background to-blush">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Header */}
          <span className="inline-block text-xs tracking-[0.3em] uppercase text-rose-gold mb-4 opacity-0 animate-fade-up font-medium">
            Our Story
          </span>

          <h2 className="luxury-heading text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-8 opacity-0 animate-fade-up stagger-1">
            Defined by Subtle Luxury
          </h2>

          {/* Brand Story */}
          <div className="space-y-6 opacity-0 animate-fade-up stagger-2">
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              At <span className="text-rose-gold font-medium">ELANORA</span>, we see jewelry as more than an accessory — it is an expression of individuality, confidence, and timeless beauty. Every piece we create is meant to become a part of your everyday moments, quietly enhancing who you are.
              Our designs are inspired by modern elegance and crafted with a deep appreciation for fine details. We focus on balance — between simplicity and sophistication, tradition and contemporary style. The result is jewelry that feels refined, effortless, and endlessly wearable.
              Each creation is thoughtfully designed using premium-quality materials and finished with care to ensure comfort, durability, and lasting brilliance. From subtle everyday essentials to statement pieces that elevate special occasions, ELANORA jewelry is made to complement every chapter of your life.

            </p>

            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              ELANORA stands for quiet luxury, thoughtful craftsmanship, and timeless design. Our goal is simple: to create jewelry that feels as special as the person wearing it.
              Welcome to ELANORA — where elegance is effortless, and every detail matters.
            </p>
          </div>

          {/* Contact Email */}
          <div className="mt-10 opacity-0 animate-fade-up stagger-3">
            <a
              href="mailto:Pelanora@gmail.com"
              className="inline-flex items-center gap-3 text-rose-gold hover:text-primary transition-colors duration-300 group"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-lg tracking-wide">Pelanora@gmail.com</span>
            </a>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { title: "Gift-oriented", description: "Jewelry that turns moments into cherished gifts." },
              { title: "Premium Quality", description: "Only the finest AD stones are selected for our jewellery" },
              { title: "Timeless Design", description: "Designs that transcend trends and seasons" },
            ].map((value, index) => (
              <div
                key={value.title}
                className={`p-8 premium-card opacity-0 animate-fade-up bg-background/80 backdrop-blur-sm`}
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <h3 className="font-serif text-xl text-foreground mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

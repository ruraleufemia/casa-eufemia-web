import { useTranslation } from "react-i18next";

const AboutSection = () => {
  const { t } = useTranslation();
  const imageUrl = t("about.welcomeImage");

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl font-display font-light tracking-tight text-foreground mb-12">
          {t("about.title")}
        </h2>

        <div className="grid lg:grid-cols-2 items-center gap-10 lg:gap-16 ">
          <div className="order-last lg:order-first animate-fade-in">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-light tracking-tight text-foreground mb-7">
              {t("about.welcomeHeading")}
            </h3>
            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-muted-foreground font-light">
              {["welcomeP1", "welcomeP2", "welcomeP3"].map((key) => (
                <p key={key}>{t(`about.${key}`)}</p>
              ))}
            </div>
            <p className="mt-7 text-lg font-medium text-primary">{t("about.welcomeDirect")}</p>
            <p className="mt-7 text-lg font-display text-foreground">{t("about.welcomeSignoff")}</p>
          </div>

          <figure className="order-first lg:order-last overflow-hidden rounded-xl bg-muted shadow-sm border border-border animate-fade-in">
            <img
              src={imageUrl}
              alt={t("about.welcomeImageAlt")}
              width={1016}
              height={1548}
              loading="lazy"
              decoding="async"
              className="w-full h-[420px] sm:h-[540px] lg:h-[640px] object-cover object-center"
            />
            <figcaption className="px-5 py-3 text-sm text-muted-foreground">{t("about.welcomeImageCaption")}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

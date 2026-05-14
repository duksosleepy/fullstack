import { Wrench, ExternalLink, X, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 md:gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Wrench className="h-4.5 w-4.5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">MakersG Workshop</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="flex gap-2">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/50 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary">
                <ExternalLink className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/50 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary">
                <X className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/50 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              {t("footer.projectsSection")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/projects" className="text-muted-foreground transition-colors hover:text-primary">
                  {t("footer.allProjects")}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-muted-foreground transition-colors hover:text-primary">
                  {t("footer.esp32Projects")}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-muted-foreground transition-colors hover:text-primary">
                  {t("footer.arduinoProjects")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              {t("footer.learnSection")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/blog" className="text-muted-foreground transition-colors hover:text-primary">
                  {t("footer.tutorials")}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-muted-foreground transition-colors hover:text-primary">
                  {t("footer.caseStudies")}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-muted-foreground transition-colors hover:text-primary">
                  {t("footer.documentation")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              {t("footer.companySection")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-muted-foreground transition-colors hover:text-primary">
                  {t("footer.aboutUs")}
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  {t("footer.contact")}
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  {t("footer.community")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MakersG Workshop. {t("footer.rights")}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

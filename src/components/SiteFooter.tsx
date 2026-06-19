import Link from "next/link";
import { footerLinks, socialLinks } from "@/data/home-content";
import { LinkedInIcon, XIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer
      id="site-footer"
      className="pb-[calc(var(--container-padding)*0.75)] pt-[var(--space-8xl)] text-devin-black"
    >
      <div className="devin-container">
        <div className="devin-grid gap-12 border-b border-devin-primary-04 pb-16">
          <div className="col-span-12 lg:col-span-6">
            <h3 id="site-footer__top-left-title" className="devin-h2 mb-8">
              Build more with
              <span className="devin-text-accent"> Devin</span>
            </h3>
            <Link href="https://app.devin.ai/signup" className="devin-btn-primary">
              Get started
            </Link>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="rounded-2xl bg-devin-card-bg p-8">
              <h4 className="mb-2 text-xl font-medium">Need Devin for your enterprise?</h4>
              <p className="mb-6 text-[var(--body-size)] leading-relaxed text-devin-dark/80">
                Devin Enterprise provides additional capabilities, security and control for your
                organization.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="https://devin.ai/enterprise"
                  className="text-sm font-medium text-devin-primary hover:underline"
                >
                  Learn about Devin Enterprise
                </Link>
                <Link
                  href="https://www.cognition.ai/get-started#company"
                  className="text-sm font-medium text-devin-primary hover:underline"
                >
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="devin-grid items-center gap-6 pt-8">
          <div className="col-span-12 flex flex-wrap gap-6 lg:col-span-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-base text-devin-black transition-colors hover:text-devin-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="col-span-12 flex gap-4 lg:col-span-6 lg:justify-end">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-devin-primary-04 text-devin-black transition-colors hover:border-devin-primary hover:text-devin-primary"
                aria-label={link.label}
              >
                {link.label.includes("LinkedIn") ? <LinkedInIcon /> : <XIcon />}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

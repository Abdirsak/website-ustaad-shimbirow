import { Facebook, Mail, Phone, Video } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-start">
            <div className="space-y-6">
              <div className="max-w-3xl space-y-4">
                <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
                  Contact
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                  Get in touch with Sheikh Shimbirow's team
                </h1>
                <p className="text-base leading-8 text-muted-foreground sm:text-lg">
                  We are here to answer your questions, provide support, and
                  help you access the latest lectures, books, and fatwa
                  resources. Fill the form to send a message or use one of the
                  direct contact options.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-sm shadow-primary/5">
                  <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
                    Email
                  </p>
                  <a
                    href="mailto:shimbirow@googlemail.com"
                    className="mt-3 block text-base font-semibold text-foreground transition hover:text-primary"
                  >
                    shimbirow@googlemail.com
                  </a>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Send your questions or collaboration requests and we will
                    reply soon.
                  </p>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6 shadow-sm shadow-primary/5">
                  <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
                    Phone
                  </p>
                  <a
                    href="tel:+252615942220"
                    className="mt-3 block text-base font-semibold text-foreground transition hover:text-primary"
                  >
                    +252 61 594 2220
                  </a>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Call or send a WhatsApp message during working hours for
                    quick support.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm shadow-primary/5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
                      Social
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-foreground">
                      Follow our channels
                    </h2>
                  </div>
                </div>

                <div className="mt-6 grid gap-4">
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-border bg-muted px-4 py-4 transition hover:border-primary hover:bg-primary/5"
                  >
                    <Facebook className="h-5 w-5 text-secondary" />
                    <div>
                      <p className="font-semibold text-foreground">Facebook</p>
                      <p className="text-sm text-muted-foreground">
                        Follow the latest updates
                      </p>
                    </div>
                  </a>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-border bg-muted px-4 py-4 transition hover:border-primary hover:bg-primary/5"
                  >
                    <Mail className="h-5 w-5 text-secondary" />
                    <div>
                      <p className="font-semibold text-foreground">YouTube</p>
                      <p className="text-sm text-muted-foreground">
                        Watch new lectures and sermons
                      </p>
                    </div>
                  </a>
                  <a
                    href={SOCIAL_LINKS.tiktok}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-border bg-muted px-4 py-4 transition hover:border-primary hover:bg-primary/5"
                  >
                    <Video className="h-5 w-5 text-secondary" />
                    <div>
                      <p className="font-semibold text-foreground">TikTok</p>
                      <p className="text-sm text-muted-foreground">
                        Join short teaching clips
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-card p-8 shadow-xl shadow-primary/5">
              <div className="space-y-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
                    Send a message
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold text-foreground">
                    We are ready to help
                  </h2>
                </div>

                <form className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm text-muted-foreground">
                      Name
                      <input
                        type="text"
                        placeholder="Your name"
                        className="mt-3 w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                      />
                    </label>
                    <label className="block text-sm text-muted-foreground">
                      Email
                      <input
                        type="email"
                        placeholder="you@example.com"
                        className="mt-3 w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                      />
                    </label>
                  </div>

                  <label className="block text-sm text-muted-foreground">
                    Subject
                    <input
                      type="text"
                      placeholder="Subject"
                      className="mt-3 w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </label>

                  <label className="block text-sm text-muted-foreground">
                    Message
                    <textarea
                      rows={6}
                      placeholder="Write your message here"
                      className="mt-3 w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-2xl bg-secondary px-6 py-3 text-base font-semibold text-secondary-foreground transition hover:bg-secondary/90"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

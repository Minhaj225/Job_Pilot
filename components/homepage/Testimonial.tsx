import Image from "next/image";

export function Testimonial() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-24">
        <div className="flex flex-col items-center text-center">
          {/* Label */}
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Success Stories
          </span>

          {/* Quote */}
          <blockquote className="mt-6 max-w-[640px] text-xl font-medium leading-relaxed text-text-primary md:text-2xl">
            &ldquo;I used to spend my evenings copy-pasting resumes. Now I open
            my dashboard to see interviews waiting. It feels like cheating. Had
            3 offers on the table simultaneously.&rdquo;
          </blockquote>

          {/* Author */}
          <div className="mt-8 flex items-center gap-3">
            <Image
              src="/images/user-icon.png"
              alt="Tom Wilson"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <div className="text-left">
              <p className="text-sm font-semibold text-text-primary">
                Tom Wilson
              </p>
              <p className="text-xs text-text-muted">Junior Developer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

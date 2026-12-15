"use client"

import { FinderLayout } from "@/components/finder-layout"

export default function ContactPage() {
  return (
    <FinderLayout title="contact" activeSection="contact">
      <div className="p-8 md:p-12 min-h-[60vh] flex flex-col justify-center">
        <div className="space-y-8">
          <h1 className="font-serif text-4xl md:text-5xl text-espresso">
            Get in touch
          </h1>

          <div className="space-y-6">
            <a 
              href="mailto:anshikasinghb48@gmail.com"
              className="block font-sans text-2xl md:text-4xl text-espresso hover:text-[#6FA3C4] transition-colors"
            >
              anshikasinghb48@gmail.com
            </a>

            <div className="flex gap-6">
              <a 
                href="https://www.linkedin.com/in/anshika-singh-bb9572203/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-espresso/60 hover:text-espresso transition-colors underline underline-offset-4"
              >
                LinkedIn
              </a>
              <a 
                href="https://github.com/Anshika0651"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-espresso/60 hover:text-espresso transition-colors underline underline-offset-4"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-espresso/10">
            <p className="text-espresso/60 text-sm leading-relaxed max-w-md">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Drop me a line and let&apos;s create something amazing together.
            </p>
          </div>

        </div>
      </div>
    </FinderLayout>
  )
}

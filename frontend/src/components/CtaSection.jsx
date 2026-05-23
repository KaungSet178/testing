export default function CtaSection() {
  return (
    <section className="py-24 px-margin-desktop">
      <div className="max-w-container-max mx-auto bg-primary rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
        <div className="relative z-10 space-y-8">
          <h2 className="font-display-lg text-display-lg text-on-primary">
            Ready to transform your life?
          </h2>
          <p className="text-body-lg font-body-lg text-on-primary-container max-w-2xl mx-auto">
            Join 50,000+ professionals who use HabitHub to stay focused and productive every day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="w-full sm:w-auto px-10 py-5 bg-secondary text-on-secondary rounded-2xl font-headline-md text-headline-md hover:scale-105 transition-all shadow-xl">
              Get Started Free
            </button>
            <p className="text-on-primary-container font-label-md text-label-md">
              No credit card required.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-on-primary/5 rounded-full blur-[100px] -ml-48 -mb-48" />
      </div>
    </section>
  )
}

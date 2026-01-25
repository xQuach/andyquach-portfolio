export default function Education() {
  return (
    <section id="education" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center text-darkBrown">
          Education & Volunteering
        </h2>

        <div className="space-y-8">
          {/* Education */}
          <div className="bg-cream rounded-lg p-8 border border-warmGray/10">
            <h3 className="text-2xl font-serif font-bold text-darkBrown mb-3">
              University of Cambridge
            </h3>
            <p className="text-lg text-warmGray mb-2">
              BA Economics, First Class Honours
            </p>
            <p className="text-warmGray/80">
              King's College Scholar (top 10%) | 2014 – 2017
            </p>
          </div>

          {/* Volunteering */}
          <div className="bg-cream rounded-lg p-8 border border-warmGray/10">
            <h3 className="text-xl font-semibold text-darkBrown mb-3">
              Volunteering
            </h3>
            <p className="text-warmGray mb-2">
              <strong className="text-darkBrown">Governor, Bishop Vesey's Grammar School</strong>
            </p>
            <p className="text-warmGray/80">
              Supporting strategic planning for top 1% UK state school
            </p>
          </div>

          {/* Interests */}
          <div className="bg-cream rounded-lg p-8 border border-warmGray/10">
            <h3 className="text-xl font-semibold text-darkBrown mb-3">
              Interests
            </h3>
            <p className="text-warmGray">
              Endurance sport (Hyrox/running), travel, languages (Vietnamese)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

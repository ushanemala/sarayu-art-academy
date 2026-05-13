export default function PaintingCourseWebsite() {

  const courses = [
  {
    title: "Tanjore & Pichwai Master Course",
    desc: "Complete traditional Indian painting course covering Tanjore gold foil work, embossing, Krishna themes, detailing, coloring, and Pichwai techniques.",
    level: "Complete Course",
  },
];

  const gallery = [
    "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1200&auto=format&fit=crop",
  ];

  return (
    <div className="min-h-screen bg-[#faf6ef] text-gray-800">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-r from-yellow-100 via-orange-50 to-red-100">

        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">

          <div>

            <p className="inline-block px-4 py-2 rounded-full bg-red-100 text-red-700 text-sm font-semibold mb-6">
              Sarayu Art Academy
            </p>

            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6">

              Learn
              <span className="text-red-700"> Tanjore </span>
              &
              <span className="text-orange-600"> Pichwai </span>
              Painting

            </h1>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">

              Discover the beauty of Indian traditional art through
              authentic Tanjore and Pichwai painting classes.
              Learn gold foil work, embossing, Krishna themes,
              detailing, and artistic techniques from expert artists.

            </p>

            <div className="flex gap-4 flex-wrap">

              <button
  onClick={() => window.open("https://wa.me/9247768906")}
  className="px-8 py-4 rounded-2xl bg-red-700 text-white font-semibold shadow-lg hover:scale-105 transition duration-300"
>
  Join Classes
</button>

              <button
  onClick={() => {
    document.getElementById("gallery").scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="px-8 py-4 rounded-2xl border border-gray-300 bg-white hover:bg-gray-100 transition"
>
  View Gallery
</button>

            </div>

          </div>

          <div>

            <img
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop"
              alt="Traditional Painting"
              className="rounded-[40px] shadow-2xl h-[550px] w-full object-cover"
            />

          </div>

        </div>

      </section>

      {/* ABOUT */}
      <section
  id="gallery"
  className="max-w-7xl mx-auto px-6 py-20"
>

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold mb-4">
            About Our Art Classes
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">

            We specialize only in traditional Indian paintings —
            especially Tanjore and Pichwai art forms.
            Our classes help students learn authentic techniques,
            cultural symbolism, detailing, color combinations,
            and professional artwork creation.

          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">

            <div className="text-5xl mb-4">✨</div>

            <h3 className="text-2xl font-semibold mb-3">
              Gold Foil Work
            </h3>

            <p className="text-gray-600">
              Learn original Tanjore embossing and gold foil techniques.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">

            <div className="text-5xl mb-4">🎨</div>

            <h3 className="text-2xl font-semibold mb-3">
              Traditional Designs
            </h3>

            <p className="text-gray-600">
              Practice divine Indian motifs and heritage art styles.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">

            <div className="text-5xl mb-4">🪔</div>

            <h3 className="text-2xl font-semibold mb-3">
              Cultural Art
            </h3>

            <p className="text-gray-600">
              Explore Krishna-inspired Pichwai paintings and storytelling.
            </p>

          </div>

        </div>

      </section>

      {/* COURSES */}
      <section className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-4xl font-bold mb-4">
              Our Courses
            </h2>

            <p className="text-gray-600">
              Learn step-by-step with guided traditional art programs.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {courses.map((course, index) => (

              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl p-8 hover:scale-105 transition duration-300"
              >

                <div className="flex justify-between items-center mb-4">

                  <h3 className="text-2xl font-bold">
                    {course.title}
                  </h3>

                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                    {course.level}
                  </span>

                </div>

                <p className="text-gray-600 mb-6">
                  {course.desc}
                </p>

                <button
  onClick={() => window.open("https://wa.me/916300712014")}
  className="w-full py-3 rounded-2xl bg-red-700 text-white font-semibold hover:scale-105 transition duration-300"
>
  Enroll Now
</button>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* GALLERY */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold mb-4">
            Artwork Gallery
          </h2>

          <p className="text-gray-600">
            Traditional paintings created by our students.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {gallery.map((img, index) => (

            <img
              key={index}
              src={img}
              alt="Painting"
              className="rounded-3xl h-80 w-full object-cover shadow-xl hover:scale-105 transition duration-300"
            />

          ))}

        </div>

      </section>

      {/* CONTACT */}
      <section className="py-20 bg-red-700 text-white">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold mb-6">
            Start Your Traditional Art Journey
          </h2>

          <p className="text-lg mb-8 opacity-90">

            Join our Tanjore and Pichwai painting classes
            and learn timeless Indian art forms.

          </p>

          <button
  onClick={() => window.open("https://wa.me/919247768906")}
  className="px-10 py-4 rounded-2xl bg-black text-white font-semibold hover:scale-105 transition duration-300"
>
  Contact Us on WhatsApp
</button>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-10">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

          <div>

            <h3 className="text-2xl font-bold">
              Sarayu Art Academy
            </h3>

           <p className="text-gray-400 mt-2 leading-7">
  Yanamalakuduru-Lakulu, <br />
  Opp Pardhasaradhi Kalyana Mandapam, <br />
  Indira Nagar 2, <br />
  Opp Sai Ramalayam, <br />
  Door No: 5-102, <br />
  Vijayawada, Krishna District - 520007
</p>

          </div>

          <div className="flex gap-6 text-lg">

            

          </div>

        </div>

      </footer>

    </div>
  );
}
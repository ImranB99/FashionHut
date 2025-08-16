const ContactUs = () => {
  return (
    <section className="px-4 py-12 bg-white text-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-orange-600">
          Get in Touch
        </h2>
        <p className="mb-8 text-lg">
          Have questions, suggestions, or just want to say hello? We'd love to hear from you!
        </p>

        <form className="grid gap-6 mb-10">
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="input input-bordered w-full border border-orange-600 focus:outline-none"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="input input-bordered w-full border border-orange-600 focus:outline-none"
              required
            />
          </div>

          <textarea
            placeholder="Your Message"
            className="textarea textarea-bordered w-full border border-orange-600 focus:outline-none"
            rows="5"
            required
          ></textarea>

          <button
            type="submit"
            className="w-full md:w-fit px-6 py-3 bg-orange-600 text-white rounded hover:bg-orange-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* Company Address */}
        <div className="bg-orange-50 p-6 rounded shadow-md text-left">
          <h3 className="text-2xl font-semibold text-orange-600 mb-4">Our Address</h3>
          <p>
            ELEPHANT ROAD<br />
            SHOP-31, 3RD FLOOR, TROPICAL COMPLEX<br />
            SHOPPING MALL, 28, NEW ELEPHANT ROAD<br />
            DHAKA
          </p>
          <p className="mt-4">
            <span className="font-semibold">Email:</span> fashionhut@gmail.com<br />
            <span className="font-semibold">Phone:</span> ‪+88 01919 797399‬
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;

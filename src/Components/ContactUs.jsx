import React from 'react';

const ContactUs = () => {
  return (
    <div className="relative w-full sm:px-12 md:px-18 px-5 py-20 bg-gray-100">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-orange text-center tracking-tight">
        Contact Us
      </h1>

      {/* Contact Info */}
      <div className="flex flex-col sm:flex-row justify-between mt-12 gap-8 max-w-4xl mx-auto text-center sm:text-left">
        <div className="flex flex-col items-center sm:items-start flex-1 px-4">
          <i className="ri-map-pin-2-fill text-primary-orange text-3xl"></i>
          <p className="text-lg text-black/50 tracking-tight mt-2">
            203 Fake St. Mountain View, San Francisco, California, USA
          </p>
        </div>
        <div className="flex flex-col items-center sm:items-start flex-1 px-4">
          <i className="ri-phone-line text-primary-orange text-3xl"></i>
          <p className="text-lg text-black/50 tracking-tight mt-2">+1 232 3235 324</p>
        </div>
        <div className="flex flex-col items-center sm:items-start flex-1 px-4">
          <i className="ri-mail-line text-primary-orange text-3xl"></i>
          <p className="text-lg text-black/50 tracking-tight mt-2">youremail@domain.com</p>
        </div>
      </div>

      {/* Contact Form */}
      <form className="bg-white rounded-lg max-w-4xl mx-auto mt-16 px-8 py-10 shadow-md">
        <h2 className="text-2xl text-black/90 font-semibold mb-8">Contact Form</h2>

        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex-1">
            <label htmlFor="firstname" className="text-md text-black/80 block mb-2">
              First Name
            </label>
            <input
              type="text"
              id="firstname"
              name="firstname"
              required
              className="w-full h-12 px-5 py-3 border border-black/20 rounded-full text-lg focus:outline-primary-orange focus:ring-2 focus:ring-primary-orange"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="lastname" className="text-md text-black/80 block mb-2">
              Last Name
            </label>
            <input
              type="text"
              id="lastname"
              name="lastname"
              required
              className="w-full h-12 px-5 py-3 border border-black/20 rounded-full text-lg focus:outline-primary-orange focus:ring-2 focus:ring-primary-orange"
            />
          </div>
        </div>

        <div className="mt-6">
          <label htmlFor="email" className="text-md text-black/80 block mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full h-12 px-5 py-3 border border-black/20 rounded-full text-lg focus:outline-primary-orange focus:ring-2 focus:ring-primary-orange"
          />
        </div>

        <div className="mt-6">
          <label htmlFor="subject" className="text-md text-black/80 block mb-2">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            className="w-full h-12 px-5 py-3 border border-black/20 rounded-full text-lg focus:outline-primary-orange focus:ring-2 focus:ring-primary-orange"
          />
        </div>

        <div className="mt-6">
          <label htmlFor="message" className="text-md text-black/80 block mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            className="w-full px-5 py-4 border border-black/20 rounded-3xl text-lg resize-y focus:outline-primary-orange focus:ring-2 focus:ring-primary-orange"
          />
        </div>

        <button
          type="submit"
          className="mt-10 w-full sm:w-auto h-12 px-8 bg-primary-orange text-white rounded-full hover:bg-amber-600 active:bg-amber-700 transition cursor-pointer"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactUs;

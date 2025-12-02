import React, { useState,useRef } from "react";
import emailjs from "@emailjs/browser";
const  ContactForm = () => {

     const form = useRef();

    const sendEmail = (e) =>{
        e.preventDefault();

        emailjs.sendForm("service_k0d63sb","template_go814sk",form.current , "89B5ucAxipgWx43Ki").then(
            ()=>{
                alert("Message send successfully");
                form.current.reset();
            },
            (error) =>{
                alert("Failed to send message try again", error.text)
            }
        )
    }

  return (
    <div className="container mx-auto mt-10 p-6">
    <div className=" p-6 bg-white rounded-md shadow-md">
      <h2 className="text-2xl font-semibold mb-6">Contact Us</h2>
      <form ref={form} onSubmit={sendEmail} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            name="user_name"
            placeholder="Your name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            name="user_email"
            placeholder="Your email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="subject">
            Subject
          </label>
          <input
            type="subject"
            name="subject"
            placeholder="Your subject"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Your message"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="4"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
        >
          Send
        </button>
      </form>
    </div>
    </div>
  );
};

export default ContactForm;

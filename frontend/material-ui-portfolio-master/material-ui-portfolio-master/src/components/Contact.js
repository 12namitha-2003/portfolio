
import React, { useState } from "react";
import "./Contact.css";
import { API_BASE_URL } from "../services/adminApi";
function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSending(true);
        setStatus("");

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/contact/send/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    Object.values(data).flat().join(" ")
                    || "Unable to send your message."
                );
            }

            setStatus("Your message has been sent successfully!");

            setFormData({
                name: "",
                email: "",
                message: "",
            });
        } catch (error) {
            setStatus(
                error.message || "Something went wrong. Please try again."
            );
        } finally {
            setSending(false);
        }
    };

    return (
        <section className="contact-page">

            <div className="contact-heading">
                <span className="contact-background-title">
                    CONTACT
                </span>

                <h1>Get in Touch</h1>

                <div className="contact-heading-line"></div>
            </div>

            <div className="contact-form-container">

                <h2>SEND  A NOTE</h2>

                <form onSubmit={handleSubmit}>

                    <div className="contact-input-row">

                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            maxLength={150}
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <textarea
                        name="message"
                        placeholder="What Can I Create for You?"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        maxLength={5000}
                    />

                    {status && (
                        <p
                            className={
                                status.includes("successfully")
                                    ? "contact-success"
                                    : "contact-error"
                            }
                            role="status"
                        >
                            {status}
                        </p>
                    )}

                    <div className="contact-submit-container">
                        <button type="submit" disabled={sending}>
                            {sending ? "Sending..." : "Send Message"}
                        </button>
                    </div>

                </form>

            </div>

        </section>
    );
}

export default Contact;

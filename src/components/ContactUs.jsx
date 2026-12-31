import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setSent(true);
  };

  return (
    <div className="admin-table-wrap">
      <div className="admin-table-heading">
        <h2>Contact <em>Us</em></h2>
      </div>

      {sent ? (
        <div className="empty-state">
          <h2>Thanks for writing.</h2>
          <p>This is a demo form, so your message wasn’t actually sent.</p>
          <button type="button" className="btn btn-dark" onClick={() => setSent(false)}>
            Write another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Your name
              <input name="name" type="text" placeholder="Your name" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" placeholder="Email address" required />
            </label>
            <label className="span-2">
              Topic
              <select name="topic">
                <option value="order-help">Order help</option>
                <option value="returns">Returns</option>
                <option value="product-question">Product question</option>
                <option value="something-else">Something else</option>
              </select>
            </label>
            <label className="span-2">
              Message
              <textarea
                name="message"
                rows={5}
                placeholder="How can we help?"
                required
                className="w-full border border-[var(--line,#e3e1d9)] bg-[var(--surface,#fff)] p-3"
              />
            </label>
          </div>
          <button type="submit" className="btn btn-dark checkout-submit">
            Send message →
          </button>
        </form>
      )}
    </div>
  );
}
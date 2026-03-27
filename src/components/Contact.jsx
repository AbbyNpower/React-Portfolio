const Contact = () => {
  return (
    <section id="contact" class="contact">
        <h2>Contact Me</h2>
        <br />
        <form>
            <input type="text" placeholder="Your Name"/>
            <input type="text" placeholder="Your Email"/>
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit">Send</button>
        </form>
      </section>
  )
}

export default Contact
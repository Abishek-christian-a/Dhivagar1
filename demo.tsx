const AchievementSection = () => {
  return (
    <section id="home" className="flex flex-col lg:flex-row items-center justify-around gap-12 px-6 md:px-16 py-20 bg-gradient-to-br from-[#e8fdfd] to-white rounded-[40px] my-16 mx-4 md:mx-8 shadow-medium">
      <div className="flex-1 min-w-[300px]">
        <div className="bg-white border-l-[6px] border-primary rounded-2xl p-8 md:p-12 text-center shadow-soft hover:shadow-medium hover:-translate-y-2 transition-smooth">
          <h2 className="text-primary-dark text-3xl md:text-4xl font-bold mb-6">
            Free Webinar Session – Join Now
          </h2>
          <p className="text-foreground/80 leading-relaxed mb-6 text-lg">
            Join our exclusive webinar designed for business owners who want to 
            expand, innovate, and grow with the power of <span className="font-semibold text-primary">MSME loans.</span>
          </p>
          <p className="text-foreground/80 mb-8 text-lg">
            Register today to secure your spot, success begins with the right knowledge!
          </p>
          <a 
            href="#registration-form" 
            className="inline-block gradient-primary text-white font-semibold px-10 py-4 rounded-full shadow-medium hover:scale-105 transition-smooth"
          >
            Register now for Webinar
          </a>
        </div>
      </div>

      <div className="flex-1 text-center">
        <img 
          src="/Screenshot 2025-10-25 120939.png" 
          alt="Business Achievement Award" 
          className="w-full max-w-[600px] rounded-2xl shadow-medium hover:scale-105 hover:shadow-[0_25px_60px_rgba(0,191,166,0.3)] transition-smooth"
        />
      </div>
    </section>
  );
};

export default AchievementSection;
const Home = ({ className }) => {
  return (
    <section className={className}>
      <div className="p-10 pt-0 sm:pt-10 max-w-lg">
        <h1 className="text-2xl sm:text-3xl">
          Hey there! Welcome to my web.
          <br />
          I'm a <span className="highlight">software engineer</span> who{" "}
          <span className="highlight">loves</span> what he does
        </h1>
        <p className="text-justify mt-5 text-gray-500">
          Throughout high school, I wondered how desktop applications and
          dynamic pages were supported. This led me to get a brief introduction
          to the awesome world of object oriented programming. I started
          learning some Java while trying to do some new projects.
        </p>
      </div>
    </section>
  );
};

export default Home;

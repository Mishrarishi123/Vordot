
const news = [
  {
    type: "Education",
    topic: "6 Real-World Threats to Chromebooks and ChromeOS",
    description:
      "Today's cyber attackers move fast. Fast enough that 1-10-60 has become an obsolete model for effective detection",
    date: "JANUARY 10, 2025",
  },
  {
    type: "News",
    topic: "7 Real-World Threats to Chromebooks and ChromeOS",
    description:
      "Today's cyber attackers move fast. Fast enough that 1-10-60 has become an obsolete model for effective detection",
    date: "JANUARY 10, 2025",
  },
  {
    type: "Education",
    topic: "8 Real-World Threats to Chromebooks and ChromeOS",
    description:
      "Today's cyber attackers move fast. Fast enough that 1-10-60 has become an obsolete model for effective detection",
    date: "JANUARY 10, 2025",
  },
  {
    type: "News",
    topic: "8 Real-World Threats to Chromebooks and ChromeOS",
    description:
      "Today's cyber attackers move fast. Fast enough that 1-10-60 has become an obsolete model for effective detection",
    date: "JANUARY 10, 2025",
  },
  {
    type: "Education",
    topic: "8 Real-World Threats to Chromebooks and ChromeOS",
    description:
      "Today's cyber attackers move fast. Fast enough that 1-10-60 has become an obsolete model for effective detection",
    date: "JANUARY 10, 2025",
  },
  {
    type: "News",
    topic: "8 Real-World Threats to Chromebooks and ChromeOS",
    description:
      "Today's cyber attackers move fast. Fast enough that 1-10-60 has become an obsolete model for effective detection",
    date: "JANUARY 10, 2025",
  },
];

const Card = () => {
  return (
    <>
      {news.map((singlenews, idx) => (
        <div className="col-span-2" key={singlenews.topic + idx}>
          <div
            className="bg-[#1C103E] bg-blend-overlay news_bg bg-cover bg-center overflow-hidden transform transition duration-300 hover:scale-105
          sm:transition sm:duration-300 sm:hover:scale-105 shadow-lg shadow-black"
          >
            <div className="py-6">
              <h5 className="text-slate-400 px-8 py-4">{singlenews.type}</h5>
              <h1 className="text-3xl text-white px-8">
                {/* 6 Real-World Threats to
              <br />
              Chromebooks and
              <br />
              ChromeOS */}
                {singlenews.topic}
              </h1>
              <div className="text-slate-300 text-xs px-8 py-4 ">
                {/* Today's cyber attackers move fast. Fast enough that 1-10-60 has
              become an
              <br />
              obsolete model for effective detection */}
                {singlenews.description}
              </div>
              <div className="text-slate-400 text-xs px-8 py-4 ">
                {singlenews.date}
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default Card
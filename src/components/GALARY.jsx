import React from "react";

function GALARY() {
  const Galary = [
    {
      img: "g1.png",
    },
    {
      img: "g2.png",
    },
    {
      img: "g3.png",
    },
    {
      img: "g2.png",
    },
    {
      img: "g1.png",
    },
    {
      img: "g2.png",
    },
  ];
  return (
    <section className="border p-10 mb-10">
      <div className="container mx-auto">
        <h3 className="text-[#26395C] text-3xl font-semibold text-center lg:text-start">
          See How people are chilling on{" "}
          <span className="text-[#0E8BFF]">Chillsbay</span>
        </h3>
        <div className="grid md:grid-cols-3 lg:grid-cols-6 mt-8">
          {Galary.map((source) => (
            <div>
              <img
                className="w-full object-cover h-full"
                src={source.img}
                alt=""
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GALARY;

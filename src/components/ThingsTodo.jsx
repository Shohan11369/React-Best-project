import React from "react";

function ThingsToDo() {
  const cards = [
    {
      imgSrc: "/img5.png",
      title: "Eat & Drink",
    },
    {
      imgSrc: "/img6.png",
      title: "Events",
    },
    {
      imgSrc: "/img7.png",
      title: "Club",
    },
    {
      imgSrc: "/img6.png",
      title: "Things To Do",
    },
    {
      imgSrc: "/img7.png",
      title: "Club",
    },
    {
      imgSrc: "/img6.png",
      title: "Things To Do",
    },
    {
      imgSrc: "/img5.png",
      title: "Eat & Drink",
    },
    {
      imgSrc: "/img6.png",
      title: "Things To Do",
    },
  ];
  return (
    <section className="bg-[#F5FAFF] p-5">
      <div className="container mx-auto">
        <h1 className="text-center lg:text-start text-[#26395C] text-2xl lg:text-4xl font-semibold mt-10 mb-8">
          What are you in the mood for?
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-5 mb-10 container mx-auto p-4 gap-4">
          {cards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col items-center overflow-hidden"
            >
              <img
                className="w-full object-cover h-[300px] rounded-2xl"
                src={card.imgSrc}
                alt=""
              />
              <div>
                <h2 className="text-[#26395C] text-xl font-semibold mt-4 mb-4">
                  {card.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ThingsToDo;

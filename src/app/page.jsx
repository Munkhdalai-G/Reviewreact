"use client";

const list = [
  {
    id: 1,
    image: "",
    name: "Bill Anderson",
    job: "THE BOSS",
    text: "Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic.",
  },
  // { id: 2, image: "", Name: "", job: "", text: "" },
  // { id: 3, image: "", Name: "", job: "", text: "" },
  // { id: 4, image: "", Name: "", job: "", text: "" },
];
export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen">
      <Blabla />
    </div>
  );
}

const Blabla = () => {
  return (
    <div>
      {
        (list.map = (id, image, name, job, text) => {
          <CSS key={id} image={image} name={name} job={job} text={text} />;
        })
      }
    </div>
  );
};

const CSS = (image, name, job, text, id) => {
  return (
    <div className=" h-120 w-100  flex flex-col justify-center items-center gap-2">
      <div>{image}</div>
      <h4>{name}</h4>
      <p>{job}</p>
      <p>{text}</p>
      <div>
        <button>llll</button>
        <button>lllll</button>
      </div>
      <button>Surprise Me</button>
    </div>
  );
};

interface DevSectionProps {
  title: string;
  points: string[];
  image: string;
}

export default function DevSection({ title, points, image}: DevSectionProps) {
  return (
    <div className="mt-10">
      <div className="mx-6 text-3xl font-bold">
        <span className="text-[#f05122]">// </span>
        {title}
      </div>
      <div className="flex flex-row lg:flex-nowrap flex-wrap-reverse gap-6">
        <section className="mx-6 w-full max-w-3xl rounded-2xl font-oxanium">
          <ul className="mt-5 space-y-3">
            {points.map((text, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-slate-900" />
                <p className="text-lg  text-gray-500">{text}</p>
              </li>
            ))}
          </ul>
        </section>
        <img
          src={image}
          className="w-full h-[450px] object-cover lg:w-[65%] object-contain mt-5"
        />
      </div>
      <hr className="mt-8 border-gray-300"/>
    </div>
  );
}

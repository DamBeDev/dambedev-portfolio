import { type Certification } from "../../data/certifications-data"

export const CertificationCard = (certification: Certification) => {
  return (
    <div 
      className="
        bg-(--bg-card) 
        rounded-lg 
        p-4 
        shadow-[0_4px_6px_rgba(0,0,0,0.1)] 
        border-l-4 
        border-solid 
        border-(--primary-blue)
        hover:shadow-[0_6px_15px_rgba(46,144,255,0.15)]
      "
    >
      <img 
        src={certification.image} 
        alt={certification.alt} 
        className="w-full h-80 rounded-md mb-4 shadow-[0_4px_10px_rgba(46,144,255,0.2)]"
      />
      <h3 className="text-lg font-semibold mt-4">{certification.title}</h3>
      <p className="text-gray-400 mt-2">{certification.provider}</p>
      <p className="text-gray-400 mt-2">{certification.date}</p>
    </div>
  );
};
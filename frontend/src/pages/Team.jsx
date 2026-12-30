import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, User } from "lucide-react";

// আসল নাম, পদবি আর ছবি এখানে বসান। photo খালি থাকলে আইকন দেখাবে।
// ছবি public/team/ ফোল্ডারে রাখলে path হবে "/team/md.jpg"
const LEADERS = [
  {
    id: 1,
    name: "Name",
    role: "Chairman",
    photo: "",
    email: "",
    phone: "",
  },
  {
    id: 2,
    name: "Engineer Didar Alam",
    role: "Director",
    photo: "",
    email: "",
    phone: "",
  },
];

const MANAGERS = [
  {
    id: 3,
    name: "Name",
    role: "COO",
    photo: "",
    email: "",
    phone: "",
  },
  {
    id: 4,
    name: "Name",
    role: "AGM Marketing",
    photo: "",
    email: "",
    phone: "",
  },
  {
    id: 5,
    name: "Name",
    role: "Production Manager",
    photo: "",
    email: "",
    phone: "",
  },
  {
    id: 6,
    name: "Name",
    role: "Accounts Manager",
    photo: "",
    email: "",
    phone: "",
  },
];

const MemberCard = ({ member }) => (
  <motion.article whileHover={{ y: -4 }}>
    <div className="aspect-4/5 overflow-hidden rounded-xl bg-[#DCE9F1]">
      {member.photo ? (
        <img
          src={member.photo}
          alt={member.name}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-[#2D6F9F]/50">
          <User size={64} />
        </div>
      )}
    </div>

    <div className="mt-4 flex items-start justify-between gap-3 border-l-2 border-orange-600 pl-3">
      <div>
        <h3 className="font-semibold text-[#1F3544]">{member.name}</h3>
        <p className="text-sm text-[#5B7282]">{member.role}</p>
      </div>

      <div className="flex gap-1 text-[#2D6F9F]">
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            aria-label={`Email ${member.name}`}
            className="rounded-full p-2 hover:bg-[#F1F7FB]"
          >
            <Mail size={17} />
          </a>
        )}
        {member.phone && (
          <a
            href={`tel:${member.phone}`}
            aria-label={`Call ${member.name}`}
            className="rounded-full p-2 hover:bg-[#F1F7FB]"
          >
            <Phone size={17} />
          </a>
        )}
      </div>
    </div>
  </motion.article>
);

const Team = () => (
  <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
    <header className="border-b border-[#DCE9F1] pb-6">
      <h1 className="text-4xl font-bold tracking-tight text-[#1F3544] md:text-5xl">
        Management Team
      </h1>
      <p className="mt-3 max-w-md text-[#5B7282]">
        The people who lead our company.
      </p>
    </header>

    {/* শীর্ষ নেতৃত্ব: বড় কার্ড */}
    <div className="mx-auto mt-10 grid max-w-2xl gap-8 sm:grid-cols-2">
      {LEADERS.map((m) => (
        <MemberCard key={m.id} member={m} />
      ))}
    </div>

    <div className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
      {MANAGERS.map((m) => (
        <MemberCard key={m.id} member={m} />
      ))}
    </div>
  </section>
);

export default Team;

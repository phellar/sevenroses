import Image from "next/image";
import { clients } from "@/lib/data";

export default function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="border-b border-line bg-white">
      <div className="shell grid items-center gap-10 py-16 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
        <h2 id="clients-heading" className="reveal text-card text-navy">
          Trusted by businesses and organisations
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {clients.map((client) => (
            <li key={client.name} className="reveal flex h-28 items-center justify-center">
              <Image
                src={client.logo}
                alt={client.name}
                width={client.width}
                height={client.height}
                sizes="200px"
                className={`w-auto max-w-full object-contain ${client.className}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

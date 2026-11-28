import React from "react";
import Image from "next/image";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { certifications } from "@/data/company-content";

export default function CertificationsSection() {
  return (
    <section className="py-24 bg-[#F7F5EE] border-t border-[#121614]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.35em] text-[#2CB6C4] mb-3">
            Accreditation & Compliance
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#121614] tracking-tight">
            Quality You Can Verify.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#121614]/75 leading-relaxed">
            Our manufacturing and quality systems are supported by applicable certifications, regulatory licenses, and documented inspection processes. Click on any certificate to view the verified credential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#FBF9F5] border border-[#121614]/10 hover:border-[#2CB6C4] rounded-3xl p-8 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6 relative p-2 bg-white rounded-2xl shadow-sm border border-black/5 flex items-center justify-center">
                  <Image
                    src={cert.logo}
                    alt={`${cert.title} Certification`}
                    width={90}
                    height={90}
                    className="object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2CB6C4]/10 text-[#2CB6C4] text-xs font-mono font-medium mb-3">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Audit</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#121614] tracking-tight">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#B89A60] mt-1 font-semibold">
                    {cert.subtitle}
                  </p>
                  <p className="mt-4 text-sm text-[#121614]/75 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#121614]/10 flex items-center justify-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#2CB6C4] group-hover:text-[#1b3629] font-medium">
                <span>Inspect Certificate File</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { villageInfo, sarpanchInfo, exSarpanchInfo } from "@/app/helper/villageData";
import { FadeIn, SectionHeader } from "../common";

// Icons agar nahi hain toh simple emoji use karo
const CalendarIconSimple = () => <span className="text-lg">📅</span>;
const MapPinIconSimple = () => <span className="text-lg">📍</span>;
const UsersIconSimple = () => <span className="text-lg">👥</span>;
const AwardIconSimple = () => <span className="text-lg">🏛️</span>;

interface LeaderCardProps {
  leader: typeof sarpanchInfo | typeof exSarpanchInfo;
  isCurrent?: boolean;
}

function LeaderCard({ leader, isCurrent = false }: LeaderCardProps) {
  return (
    <div className={`
      group relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 
      border transition-all duration-500 hover:shadow-2xl hover:-translate-y-2
      ${isCurrent
        ? 'border-black/20 shadow-xl shadow-black/5'
        : 'border-gray-200 shadow-lg shadow-gray-100/50'
      }
    `}>
      {/* Current/Ex Badge */}
      <div className="absolute top-4 right-4">
        <span className={`
          px-4 py-1.5 text-xs font-bold rounded-full 
          ${isCurrent
            ? 'bg-black text-white'
            : 'bg-gray-200 text-gray-600'
          }
        `}>
          {isCurrent ? '● Current' : '● Former'}
        </span>
      </div>

      {/* Photo */}
      <div className="flex flex-col items-center">
        <div className={`
          w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden 
          border-4 ${isCurrent ? 'border-black' : 'border-gray-300'}
          shadow-xl transition-transform duration-500 group-hover:scale-105
        `}>
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${leader.photoUrl})` }}
          />
        </div>

        {/* Name */}
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-4">
          {leader.name}
        </h3>

        {/* Title */}
        <p className={`font-medium mb-3 ${isCurrent ? 'text-black' : 'text-gray-500'}`}>
          {leader.title}
        </p>

        {/* Tenure */}
        <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-100 px-4 py-1.5 rounded-full mb-4">
          <CalendarIconSimple />
          <span>
            {leader.tenureStart} — {leader.tenureEnd}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed text-center text-sm md:text-base">
          {leader.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 w-full mt-6 pt-6 border-t border-gray-100">
          <div className="text-center">
            <p className="text-lg font-bold text-black">{leader.tenureEnd === 'Present' ? '5+' : '5'}</p>
            <p className="text-xs text-gray-400">Years Served</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function PanchayatSection() {
  const leaders = [sarpanchInfo, exSarpanchInfo];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <SectionHeader
          badge=" Leadership"
          title={`${villageInfo.name} Village Panchayat`}
          description="Meet the elected representatives serving our community"
        />

        {/* Village Stats - Quick Info */}
        <FadeIn delay={50}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-12">
            <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100">
              <MapPinIconSimple />
              <p className="text-sm font-medium text-gray-700 mt-1">{villageInfo.name}</p>
              <p className="text-xs text-gray-400">Village</p>
            </div>
            <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100">
              <p className="text-lg font-bold text-black">{villageInfo.district}</p>
              <p className="text-xs text-gray-400">District</p>
            </div>
            <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100">
              <p className="text-lg font-bold text-black">{villageInfo.state}</p>
              <p className="text-xs text-gray-400">State</p>
            </div>
            <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100">
              <p className="text-lg font-bold text-black">{villageInfo.pincode}</p>
              <p className="text-xs text-gray-400">Pincode</p>
            </div>
          </div>
        </FadeIn>

        {/* Leaders Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {leaders.map((leader, index) => (
            <FadeIn key={index} delay={100 + index * 100}>
              <LeaderCard
                leader={leader}
                isCurrent={index === 0}
              />
            </FadeIn>
          ))}
        </div>


      </div>
    </section>
  );
}
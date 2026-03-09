import React, { useContext } from 'react';
import { BiodataContext } from '../context/BiodataContext';

const TraditionalTemplate = () => {
    const { data } = useContext(BiodataContext);

    const InfoRow = ({ label, value }) => {
        if (!value) return null;
        return (
            <div className="flex mb-2">
                <div className="w-48 font-bold text-red-900">{label}</div>
                <div className="w-4 font-bold text-red-900">:</div>
                <div className="flex-1 font-medium">{value}</div>
            </div>
        );
    };

    return (
        <div className="p-8 font-serif text-gray-900 bg-[#fffdf0] min-h-full border-[12px] border-red-800 m-4 relative shadow-inner h-full">
            <div className="border-4 border-red-800 p-6 min-h-full">
                <div className="text-center mb-6 border-b-2 border-red-800 pb-4">
                    <h1 className="text-4xl font-extrabold text-red-800 tracking-widest">BIODATA</h1>
                    <p className="text-red-700 mt-2 italic flex items-center justify-center font-semibold">
                        <span>॥</span> <span className="mx-2">Shree Ganeshay Namah</span> <span>॥</span>
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-8 mb-6">
                    {data.photo && (
                        <div className="w-40 h-48 border-4 border-red-800 mx-auto md:mx-0 shrink-0 bg-white p-1 shadow-lg transform rotate-[-2deg]">
                            <img src={data.photo} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold text-red-800 mb-3 border-b-2 border-red-200 pb-1 uppercase tracking-wide">Personal Details</h2>
                        <InfoRow label="Full Name" value={data.name} />
                        <InfoRow label="Date of Birth" value={data.dob} />
                        <InfoRow label="Time of Birth" value={data.timeOfBirth} />
                        <InfoRow label="Place of Birth" value={data.placeOfBirth} />
                        <InfoRow label="Age" value={data.age ? `${data.age} Years` : ''} />
                        <InfoRow label="Height" value={data.height} />
                        <InfoRow label="Religion" value={data.religion} />
                        <InfoRow label="Caste" value={data.caste} />
                        <InfoRow label="Gotra" value={data.gotra} />
                        <InfoRow label="Rashi" value={data.rashi} />
                        <InfoRow label="Nakshatra" value={data.nakshatra} />
                        <InfoRow label="Mother Tongue" value={data.motherTongue} />
                    </div>
                </div>

                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-red-800 mb-3 border-b-2 border-red-200 pb-1 uppercase tracking-wide">Education & Profession</h2>
                    <InfoRow label="Highest Qualification" value={data.qualification} />
                    <InfoRow label="College/University" value={data.university} />
                    <InfoRow label="Occupation" value={data.profession} />
                    <InfoRow label="Company" value={data.company} />
                    <InfoRow label="Annual Income" value={data.income} />
                </div>

                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-red-800 mb-3 border-b-2 border-red-200 pb-1 uppercase tracking-wide">Family Details</h2>
                    <InfoRow label="Father's Name" value={data.fatherName} />
                    <InfoRow label="Father's Profession" value={data.fatherProfession} />
                    <InfoRow label="Mother's Name" value={data.motherName} />
                    <InfoRow label="Mother's Profession" value={data.motherProfession} />
                    <InfoRow label="Total Siblings" value={data.siblings} />
                    <InfoRow label="Family Type" value={data.familyType} />
                    <InfoRow label="Native Place" value={data.nativePlace} />
                </div>

                {(!data.hideContact && (data.phone || data.email || data.address)) && (
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-red-800 mb-3 border-b-2 border-red-200 pb-1 uppercase tracking-wide">Contact Details</h2>
                        <InfoRow label="Contact Number" value={data.phone} />
                        <InfoRow label="Email Address" value={data.email} />
                        <InfoRow label="Residential Address" value={data.address} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default TraditionalTemplate;

import React, { useContext } from 'react';
import { BiodataContext } from '../context/BiodataContext';

const ModernTemplate = () => {
    const { data } = useContext(BiodataContext);

    const SectionTitle = ({ title }) => (
        <h3 className="text-xl font-semibold text-gray-800 border-b pb-2 mb-4 tracking-tight">
            {title}
        </h3>
    );

    const InfoItem = ({ label, value }) => {
        if (!value) return null;
        return (
            <div className="mb-3">
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">{label}</span>
                <span className="block text-gray-800 font-medium text-base mt-0.5">{value}</span>
            </div>
        );
    };

    return (
        <div className="bg-white min-h-full font-sans shadow-2xl overflow-hidden flex flex-col h-full rounded-lg text-gray-800 p-8 pt-10">

            {/* Header Profile Section */}
            <div className="flex flex-col items-center mb-10 text-center border-b border-gray-100 pb-8">
                {data.photo ? (
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-50 shadow-md mb-4 bg-white">
                        <img src={data.photo} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                ) : (
                    <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-pink-100 to-indigo-50 border-4 border-white shadow-md mb-4 flex items-center justify-center">
                        <span className="text-gray-400 font-medium">No Photo</span>
                    </div>
                )}
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-indigo-600 mb-2">
                    {data.name || 'Your Name'}
                </h1>
                <p className="text-gray-500 font-medium text-lg">
                    {data.profession ? data.profession : 'Profession'} &bull; {data.age ? `${data.age} yrs` : 'Age'} &bull; {data.height || 'Height'}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 flex-1">

                {/* Left Column */}
                <div>
                    <section className="mb-8">
                        <SectionTitle title="Personal Details" />
                        <div className="grid grid-cols-2 gap-4">
                            <InfoItem label="Date of Birth" value={data.dob} />
                            <InfoItem label="Religion" value={data.religion} />
                            <InfoItem label="Caste" value={data.caste} />
                            <InfoItem label="Mother Tongue" value={data.motherTongue} />
                            <InfoItem label="Marital Status" value={data.maritalStatus} />
                            <InfoItem label="Nationality" value={data.nationality} />
                        </div>
                    </section>

                    <section className="mb-8">
                        <SectionTitle title="Horoscope" />
                        <div className="grid grid-cols-2 gap-4">
                            <InfoItem label="Time of Birth" value={data.timeOfBirth} />
                            <InfoItem label="Place of Birth" value={data.placeOfBirth} />
                            <InfoItem label="Rashi" value={data.rashi} />
                            <InfoItem label="Nakshatra" value={data.nakshatra} />
                            <InfoItem label="Gotra" value={data.gotra} />
                        </div>
                    </section>
                </div>

                {/* Right Column */}
                <div>
                    <section className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-100 shadow-sm">
                        <SectionTitle title="Education & Career" />
                        <div className="space-y-4">
                            <InfoItem label="Highest Education" value={data.qualification} />
                            <InfoItem label="University / College" value={data.university} />
                            <InfoItem label="Current Organization" value={data.company} />
                            <InfoItem label="Annual Income" value={data.income} />
                        </div>
                    </section>

                    <section className="mb-8">
                        <SectionTitle title="Family Background" />
                        <div className="space-y-4 pt-2">
                            <InfoItem label="Father" value={data.fatherName && data.fatherProfession ? `${data.fatherName} (${data.fatherProfession})` : data.fatherName} />
                            <InfoItem label="Mother" value={data.motherName && data.motherProfession ? `${data.motherName} (${data.motherProfession})` : data.motherName} />
                            <div className="grid grid-cols-2 gap-4">
                                <InfoItem label="Siblings" value={data.siblings} />
                                <InfoItem label="Family Type" value={data.familyType} />
                                <InfoItem label="Native Place" value={data.nativePlace} />
                            </div>
                        </div>
                    </section>
                </div>

            </div>

            {(!data.hideContact && (data.phone || data.email || data.address)) && (
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <SectionTitle title="Contact Information" />
                    <div className="flex flex-wrap gap-8">
                        <InfoItem label="Phone" value={data.phone} />
                        <InfoItem label="Email" value={data.email} />
                        <div className="flex-1">
                            <InfoItem label="Address" value={data.address} />
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default ModernTemplate;

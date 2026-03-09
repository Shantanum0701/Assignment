import React, { useState } from 'react';
import PersonalDetailsForm from '../forms/PersonalDetailsForm';
import FamilyDetailsForm from '../forms/FamilyDetailsForm';
import EducationForm from '../forms/EducationForm';
import HoroscopeForm from '../forms/HoroscopeForm';
import PhotoUpload from '../components/PhotoUpload';
import TraditionalTemplate from '../templates/TraditionalTemplate';
import ModernTemplate from '../templates/ModernTemplate';

const Dashboard = () => {
    const [template, setTemplate] = useState('traditional');

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <div className="flex flex-col lg:flex-row gap-8">

                {/* Left Side: Forms */}
                <div className="lg:w-1/2 flex flex-col gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">Profile Photo</h3>
                        <PhotoUpload />
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">Personal & Contact Details</h3>
                        <PersonalDetailsForm />
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">Family Background</h3>
                        <FamilyDetailsForm />
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">Education & Profession</h3>
                        <EducationForm />
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">Horoscope Details</h3>
                        <HoroscopeForm />
                    </div>
                </div>

                {/* Right Side: Live Preview */}
                <div className="lg:w-1/2 flex flex-col">
                    <div className="sticky top-20">
                        <div className="flex justify-between items-center mb-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-800">Live Preview</h3>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setTemplate('traditional')}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition ${template === 'traditional' ? 'bg-primary text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                    Traditional
                                </button>
                                <button
                                    onClick={() => setTemplate('modern')}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition ${template === 'modern' ? 'bg-primary text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                    Modern
                                </button>
                            </div>
                        </div>

                        <div className="bg-white shadow-xl border border-gray-200 overflow-y-auto overflow-x-hidden h-[800px] w-full max-w-[210mm] mx-auto rounded">
                            {template === 'traditional' && <TraditionalTemplate />}
                            {template === 'modern' && <ModernTemplate />}
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => window.print()}
                                className="px-6 py-2 bg-dark text-white rounded-md shadow-lg hover:bg-gray-800 transition transform hover:-translate-y-0.5"
                            >
                                Download / Print
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;

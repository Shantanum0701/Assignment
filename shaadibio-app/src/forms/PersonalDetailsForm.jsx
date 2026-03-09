import React, { useContext } from 'react';
import { BiodataContext } from '../context/BiodataContext';
import { calculateAge } from '../utils/calculateAge';

const InputField = ({ label, name, type = "text", data, setData, placeholder }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input
            type={type}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            value={data[name]}
            placeholder={placeholder}
            onChange={(e) => setData({ ...data, [name]: e.target.value })}
        />
    </div>
);

const PersonalDetailsForm = () => {
    const { data, setData } = useContext(BiodataContext);

    const handleDOBChange = (e) => {
        const dob = e.target.value;
        const age = calculateAge(dob);
        setData({ ...data, dob, age });
    };

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Full Name" name="name" data={data} setData={setData} placeholder="E.g. Shreya Sharma" />
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                    <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white"
                        value={data.gender}
                        onChange={(e) => setData({ ...data, gender: e.target.value })}
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                        value={data.dob}
                        onChange={handleDOBChange}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Age (Auto-calculated)</label>
                    <input
                        type="text"
                        readOnly
                        className="w-full px-3 py-2 border border-gray-200 bg-gray-50 rounded-md shadow-sm text-gray-500 sm:text-sm"
                        value={data.age}
                    />
                </div>

                <InputField label="Height" name="height" data={data} setData={setData} placeholder="E.g. 5' 6&quot;" />
                <InputField label="Religion" name="religion" data={data} setData={setData} placeholder="E.g. Hindu" />
                <InputField label="Caste" name="caste" data={data} setData={setData} placeholder="E.g. Brahmin" />
                <InputField label="Mother Tongue" name="motherTongue" data={data} setData={setData} placeholder="E.g. Hindi" />

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Marital Status</label>
                    <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white"
                        value={data.maritalStatus}
                        onChange={(e) => setData({ ...data, maritalStatus: e.target.value })}
                    >
                        <option value="">Select</option>
                        <option value="Never Married">Never Married</option>
                        <option value="Divorced">Divorced</option>
                        <option value="Widowed">Widowed</option>
                    </select>
                </div>
                <InputField label="Nationality" name="nationality" data={data} setData={setData} placeholder="E.g. Indian" />
            </div>

            <div className="border-t pt-4 mt-6">
                <h4 className="font-semibold text-gray-700 mb-3 block">Contact Details</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField label="Contact Number" name="phone" data={data} setData={setData} placeholder="E.g. +91 9876543210" />
                    <InputField label="Email Address" name="email" type="email" data={data} setData={setData} placeholder="E.g. shreya@email.com" />
                    <div className="sm:col-span-2">
                        <InputField label="Current Address" name="address" data={data} setData={setData} placeholder="E.g. Mumbai, Maharashtra" />
                    </div>
                </div>
                <div className="mt-3 flex items-center">
                    <input
                        id="hideContact"
                        type="checkbox"
                        className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                        checked={data.hideContact}
                        onChange={(e) => setData({ ...data, hideContact: e.target.checked })}
                    />
                    <label htmlFor="hideContact" className="ml-2 block text-sm text-gray-900">
                        Hide contact details in biodata
                    </label>
                </div>
            </div>
        </div>
    );
};

export default PersonalDetailsForm;

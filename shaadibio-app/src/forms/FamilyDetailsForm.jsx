import React, { useContext } from 'react';
import { BiodataContext } from '../context/BiodataContext';

const InputField = ({ label, name, data, setData, placeholder }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            value={data[name]}
            placeholder={placeholder}
            onChange={(e) => setData({ ...data, [name]: e.target.value })}
        />
    </div>
);

const FamilyDetailsForm = () => {
    const { data, setData } = useContext(BiodataContext);

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Father's Name" name="fatherName" data={data} setData={setData} placeholder="E.g. Mr. Anil Sharma" />
                <InputField label="Father's Profession" name="fatherProfession" data={data} setData={setData} placeholder="E.g. Business / Service" />

                <InputField label="Mother's Name" name="motherName" data={data} setData={setData} placeholder="E.g. Mrs. Sunita Sharma" />
                <InputField label="Mother's Profession" name="motherProfession" data={data} setData={setData} placeholder="E.g. Homemaker" />

                <InputField label="Number of Siblings" name="siblings" data={data} setData={setData} placeholder="E.g. 1 Brother, 1 Sister" />

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Family Type</label>
                    <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white"
                        value={data.familyType}
                        onChange={(e) => setData({ ...data, familyType: e.target.value })}
                    >
                        <option value="">Select</option>
                        <option value="Nuclear">Nuclear</option>
                        <option value="Joint">Joint</option>
                    </select>
                </div>

                <InputField label="Native Place" name="nativePlace" data={data} setData={setData} placeholder="E.g. Jaipur, Rajasthan" />
            </div>
        </div>
    );
};

export default FamilyDetailsForm;

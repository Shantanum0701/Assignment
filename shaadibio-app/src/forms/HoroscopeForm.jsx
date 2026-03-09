import React, { useContext } from 'react';
import { BiodataContext } from '../context/BiodataContext';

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

const HoroscopeForm = () => {
    const { data, setData } = useContext(BiodataContext);

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Rashi" name="rashi" data={data} setData={setData} placeholder="E.g. Leo" />
                <InputField label="Nakshatra" name="nakshatra" data={data} setData={setData} placeholder="E.g. Ashwini" />
                <InputField label="Gotra" name="gotra" data={data} setData={setData} placeholder="E.g. Kashyap" />
                <InputField label="Time of Birth" name="timeOfBirth" type="time" data={data} setData={setData} />
                <InputField label="Place of Birth" name="placeOfBirth" data={data} setData={setData} placeholder="E.g. New Delhi" />
            </div>
        </div>
    );
};

export default HoroscopeForm;
